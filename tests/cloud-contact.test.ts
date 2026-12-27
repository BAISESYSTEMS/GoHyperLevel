import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { cleanContact, contactForm } from '../server/services/cloud-contact.js';
import { checkDocument } from '../server/services/site-a11y.js';
import { startTestApp } from './helpers.js';

/** Contact form of the hosted service (docs/cloud.md#contact-form): off by default, by mail to the support address, nothing stored. */

const MSG = 'Ich habe eine Frage zu HyperLevel.';

describe('contact form: checks', () => {
  it('needs an address and a message, and keeps the line breaks', () => {
    expect(cleanContact({ email: ' Mia@Example.com ', name: 'Mia\r\nBcc: x@y.de', message: 'Zeile eins\r\nZeile zwei\u0000' })).toEqual({
      values: { email: 'Mia@Example.com', name: 'Mia Bcc: x@y.de', message: 'Zeile eins\nZeile zwei' }, error: undefined,
    });
    for (const email of ['', 'kein-mail', 'a@b.de, c@d.de', 'a@b.de\nBcc: c@d.de', `${'a'.repeat(200)}@b.de`]) expect(cleanContact({ email, message: MSG }).error, email).toBe('email');
    expect(cleanContact({ email: 'a@b.de', message: '  kurz  ' }).error).toBe('message');
    expect(cleanContact({ email: 'a@b.de', message: 'x'.repeat(9000) }).values.message).toHaveLength(5000);
  });

  it('shows entered text again, escaped', () => {
    const html = contactForm({ lang: 'de', token: 't', error: 'email', values: { name: '"><script>', message: '</textarea><b>' } });
    expect(html).not.toMatch(/<script|<\/textarea><b>/);
    expect(html).toContain('aria-invalid="true"');
  });
});

describe('contact form: page', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  const prev = process.env.PGHL_CLOUD_CONTACT;
  let mails: any[] = [];
  let failing = false;
  const page = async (path = '/cloud/contact', accept = 'de') => {
    const r = await t.api.raw(path, { headers: { 'accept-language': accept } });
    return { status: r.status, body: await r.text(), headers: r.headers };
  };
  const token = async () => /name="t" value="([^"]+)"/.exec((await page()).body)![1];

  const send = async (o: Record<string, string>, path = '/cloud/contact') => {
    const r = await t.api.raw(path, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', 'accept-language': 'de' }, body: new URLSearchParams({ t: await token(), message: MSG, ...o }).toString() });
    return { status: r.status, body: await r.text() };
  };
  beforeAll(async () => {
    process.env.PGHL_CLOUD_CONTACT = '1';
    t = await startTestApp({ cloudMode: true });
    await t.setup();
    t.app.services.cloudFormMinMs = 0;
    t.app.services.cloudMailer = async (_l: unknown, m: any) => {
      if (failing) throw new Error('SMTP down');
      mails.push(m);
      return { status: 'sent' };
    };
  });
  beforeEach(() => {
    mails = [];
    failing = false;
  });
  afterAll(async () => {
    await t.close();
    if (prev === undefined) delete process.env.PGHL_CLOUD_CONTACT;
    else process.env.PGHL_CLOUD_CONTACT = prev;
  });

  it('does not exist without a support address or without the switch', async () => {
    expect((await page()).status).toBe(404);
    expect((await t.api.put('/api/cloud/console/settings', { support_email: 'info@example.com' })).status).toBe(200);
    expect((await page()).status).toBe(200);
    process.env.PGHL_CLOUD_CONTACT = '';
    expect((await page()).status).toBe(404);
    expect((await page('/cloud/legal/impressum')).body).not.toContain('/cloud/contact');
    process.env.PGHL_CLOUD_CONTACT = '1';
    expect((await page('/cloud/legal/impressum')).body).toContain('<a href="/cloud/contact">Kontakt</a>');
  });

  it('is German or English, without scripts and cookies', async () => {
    const de = await page();
    expect(de.body).toContain('<html lang="de">');
    expect(de.body).toContain('Nachricht senden');
    const en = await page('/cloud/contact', 'fr-FR,fr;q=0.9');
    expect((await page('/cloud/contact?lang=en')).body).toContain('Send message');
    for (const p of [de, en]) {
      expect(p.body).not.toContain('<script');
      expect(p.headers.get('set-cookie')).toBeNull();
      expect(checkDocument(p.body)).toEqual([]);
    }
  });

  it('sends the message to the support address, the visitor is the reply address, nothing is stored', async () => {
    const r = await send({ email: 'mia@example.com', name: 'Mia', message: 'Hallo <b>Team</b>,\nwas kostet das?' });
    expect(r.status).toBe(200);
    expect(r.body).toContain('Nachricht gesendet');
    expect(mails).toHaveLength(1);
    expect(mails[0]).toMatchObject({ to: 'info@example.com', replyTo: 'mia@example.com', subject: 'Kontaktformular: Mia' });
    expect(mails[0].text).toContain('was kostet das?');
    expect(mails[0].html).toContain('&lt;b&gt;Team');
    const tables = t.app.db.all<{ name: string }>(`SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'`).map((x) => x.name);
    expect(tables.filter((n) => /contact_?form|cloud_contact/.test(n))).toEqual([]);
  });

  it('says so when something is wrong, and keeps the text', async () => {
    const bad = await send({ email: 'kaputt' });
    expect(bad.status).toBe(400);
    expect(bad.body).toContain(MSG);
    const old = await send({ email: 'mia@example.com', t: '1.x' });
    expect([old.status, old.body.includes(MSG)]).toEqual([400, true]);
    failing = true;
    const down = await send({ email: 'ben@example.com' });
    expect(down.status).toBe(502);
    expect(down.body).toContain('nicht bei uns angekommen');
    expect(down.body).toContain('mailto:info@example.com');
    expect(mails).toHaveLength(0);
  });

  it('a filled hidden field looks like a success and sends nothing; too many messages are stopped', async () => {
    expect((await send({ email: 'bot@example.com', website: 'http://spam' })).status).toBe(200);
    expect(mails).toHaveLength(0);
    const codes: number[] = [];
    for (let i = 0; i < 6; i++) codes.push((await send({ email: `p${i}@example.com` })).status);
    expect(codes.at(-1)).toBe(429);
    expect(mails.length).toBeLessThan(6);
  });
});
