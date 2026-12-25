import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { acceptGuestLang, guestDict, guestLangOf, guestT } from '../server/i18n/guest.js';
import { startTestApp } from './helpers.js';

/** The language of the customer pages (booking, reviews, contracts): German, English or Hungarian per sub-account (server/i18n/guest.ts). */
let t: Awaited<ReturnType<typeof startTestApp>>;
let contactId = '';
const every = Object.fromEntries(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map((d) => [d, [['09:00', '17:00']]]));
const page = async (path: string) => (await t.api.raw(path)).text();
const setLang = (lang: string) => t.api.patch('/api/location', { settings: { guest_lang: lang } });

beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
  contactId = (await t.api.post('/api/contacts', { first_name: 'Vilma', last_name: 'Teszt', email: 'vilma@example.com' })).data.id;
});
afterAll(async () => {
  await t.close();
});

describe('customer-page language', () => {
  it('every text the pages use has an English and a Hungarian translation', () => {
    const files = ['server/modules/calendars.ts', 'server/services/teamcal-pages.ts', 'server/modules/teamcal-public.ts', 'server/modules/reputation.ts', 'server/modules/contracts.ts', 'server/modules/contract-signers.ts', 'server/modules/bizcards.ts', 'server/services/bizcards-model.ts', 'server/services/bizcards-page.ts'];
    const missing: string[] = [];
    for (const f of files) {
      const src = readFileSync(f, 'utf8');
      const keys = [
        ...[...src.matchAll(/\bg(?:\.js)?\('((?:[^'\\]|\\.)*)'/g)].map((m) => m[1]),
        ...[...src.matchAll(/noscriptNotice\('([^']*)', g\)/g)].map((m) => `Bitte JavaScript einschalten, um ${m[1]}.`),
        ...[...src.matchAll(/messagePage\('([^']*)', '([^']*)', (?:g|guestT)/g)].flatMap((m) => [m[1], m[2]]),
      ].map((k) => k.replace(/\\n/g, '\n'));
      for (const k of keys) for (const lang of ['en', 'hu'] as const) if (!(k in guestDict(lang))) missing.push(`${lang} ${f}: ${k}`);
    }
    expect(missing).toEqual([]);
    const en = guestDict('en');
    const hu = guestDict('hu');
    expect(Object.keys(hu).sort(), 'the dictionaries have the same keys').toEqual(Object.keys(en).sort());
    for (const de of Object.keys(en)) {
      // placeholders survive the translation
      const ph = (s: string) => (s.match(/\{\{?[^{}\s]+\}?\}/g) ?? []).sort().join(',');
      expect(ph(en[de]), de).toBe(ph(de).replace('{{signer.role|Unterzeichner}}', '{{signer.role|signer}}'));
      expect(ph(hu[de]), de).toBe(ph(de).replace('{{signer.role|Unterzeichner}}', '{{signer.role|aláíró}}'));
    }
  });

  it('German by default, the sub-account setting switches, unknown values fall back to German', async () => {
    expect(guestLangOf(t.app, t.api.location)).toBe('de');
    await setLang('hu');
    expect(guestLangOf(t.app, t.api.location)).toBe('hu');
    expect(guestLangOf(t.app, t.api.location, 'en')).toBe('en');
    expect(guestLangOf(t.app, t.api.location, '')).toBe('hu');
    await setLang('xx');
    expect(guestLangOf(t.app, t.api.location)).toBe('de');
    expect(acceptGuestLang('hu-HU,hu;q=0.9,en;q=0.8')).toBe('hu');
    expect(acceptGuestLang('fr-FR,en;q=0.5')).toBe('en');
    expect(acceptGuestLang(undefined)).toBe('de');
    expect(guestT('hu')('{n} Minuten', { n: 30 })).toBe('30 perc');
    expect(guestT('de')('{n} Minuten', { n: 30 })).toBe('30 Minuten');
    expect(guestT('en')('Ein Text, den es nicht gibt')).toBe('Ein Text, den es nicht gibt');
  });

  it('renders the booking and the manage page in Hungarian and English', async () => {
    const cal = (await t.api.post('/api/calendars', { name: 'Konzultáció', duration: 30, interval: 30, min_notice: 0, max_days: 30, availability: every, settings: { confirmation_email: false, notify_team: false, reminder_hours: 0, ask_phone: true } })).data;
    await setLang('hu');
    const hu = await page(`/book/${cal.slug}`);
    expect(hu).toContain('<html lang="hu">');
    expect(hu).toContain('30 perc');
    expect(hu).toContain('Időpont foglalása');
    expect(hu).toContain('Keresztnév');
    expect(hu).toContain('"hu-HU"');
    expect(hu).not.toContain('Termin buchen');
    expect(hu).not.toContain("'de-DE'");
    await setLang('en');
    const en = await page(`/book/${cal.slug}`);
    expect(en).toContain('<html lang="en">');
    expect(en).toContain('Book appointment');
    expect(en).not.toContain('Vorname');
    // book, then the manage page
    const slots = (await t.api.get(`/api/public/calendars/${cal.slug}/slots?days=7`)).data.days.flatMap((d: any) => d.slots);
    const b = await t.api.post(`/api/public/calendars/${cal.slug}/book`, { start: slots[0], first_name: 'Vilma', email: 'vilma@example.com' });
    expect(b.status, JSON.stringify(b.data)).toBe(200);
    await setLang('hu');
    const manage = await page(new URL(b.data.manageUrl).pathname);
    expect(manage).toContain('Időpont kezelése');
    expect(manage).toContain('visszaigazolva');
    // German stays the default
    await setLang('de');
    expect(await page(`/book/${cal.slug}`)).toContain('Termin buchen');
  });

  it('renders a team calendar page (questions, price) in Hungarian', async () => {
    const cal = (await t.api.post('/api/calendars', { name: 'Csapat', duration: 60, interval: 60, min_notice: 0, max_days: 30, availability: every, settings: { confirmation_email: false, notify_team: false, reminder_hours: 0 } })).data;
    const r = await t.api.put(`/api/team-calendars/${cal.id}`, { config: { questions: [{ id: 'q1', type: 'text', label: 'Panasz', required: false }], allow_cancel: false }, members: [] });
    expect(r.status, JSON.stringify(r.data)).toBe(200);
    await setLang('hu');
    const html = await page(`/book/${cal.slug}`);
    expect(html).toContain('Időpont kiválasztása');
    expect(html).toContain('Az Ön adatai');
    expect(html).toContain('Ezt az időpontot online nem lehet lemondani.');
    expect(html).toContain('var LOC = "hu-HU"');
    expect(html).not.toContain('Termin wählen');
    await setLang('de');
  });

  it('answers the public endpoints in Hungarian when the page asks for it', async () => {
    const cal = (await t.api.post('/api/calendars', { name: 'Hibateszt', duration: 30, interval: 30, min_notice: 0, max_days: 30, availability: every, settings: { confirmation_email: false, notify_team: false, reminder_hours: 0 } })).data;
    const r = await t.api.post(`/api/public/calendars/${cal.slug}/book`, { first_name: 'X' }, { 'x-pghl-lang': 'hu' });
    expect(r.status).toBe(400);
    expect(r.data.error).toBe('Hiányzik az e-mail-cím');
  });

  it('renders the review page in Hungarian', async () => {
    await setLang('hu');
    const req = (await t.api.post('/api/reviews/request', { contact_id: contactId })).data;
    const html = await page(`/r/${req.token}`);
    expect(html).toContain('Koppintson a csillagokra.');
    expect(html).toContain('Küldés');
    expect(html).not.toContain('Absenden');
    await setLang('de');
  });

  it('a contract can have its own language; the signing page and the copy follow it', async () => {
    await setLang('de');
    const c = (await t.api.post('/api/contracts', { kind: 'contract', contact_id: contactId, title: 'Service Agreement', content: 'Between us.', lang: 'en' })).data;
    expect(c.lang).toBe('en');
    expect(c.guest_lang).toBe('en');
    expect((await t.api.patch(`/api/contracts/${c.id}`, { lang: 'hu' })).data.lang).toBe('hu');
    expect((await t.api.patch(`/api/contracts/${c.id}`, { lang: 'xx' })).data.lang).toBe('');
    await t.api.patch(`/api/contracts/${c.id}`, { lang: 'en' });
    const sent = await t.api.post(`/api/contracts/${c.id}/send`, {});
    expect(sent.status, JSON.stringify(sent.data)).toBe(200);
    const path = new URL(sent.data.url).pathname;
    const en = await page(path);
    expect(en).toContain('<html lang="en">');
    expect(en).toContain('Sign (legally binding)');
    expect(en).toContain('Full name');
    expect(en).not.toContain('Verbindlich unterschreiben');
    // the mail went out with the English default text
    const mail = t.app.db.get<any>(`SELECT * FROM messages WHERE contact_id = ? ORDER BY created_at DESC LIMIT 1`, contactId);
    expect(mail?.subject ?? '').toContain('Please sign');
    // Hungarian
    const c2 = (await t.api.post('/api/contracts', { kind: 'contract', contact_id: contactId, title: 'Szerződés', content: 'Felek között.', lang: 'hu' })).data;
    const s2 = await t.api.post(`/api/contracts/${c2.id}/send`, {});
    const hu = await page(new URL(s2.data.url).pathname);
    expect(hu).toContain('Kötelező érvényű aláírás');
    expect(hu).toContain('A szerződést elolvastam');
  });

  it('fixes the language of a contract when it is sent', async () => {
    await setLang('hu');
    const c = (await t.api.post('/api/contracts', { kind: 'contract', contact_id: contactId, title: 'Megállapodás', content: 'Szöveg.' })).data;
    expect(c.lang).toBe('');
    const sent = await t.api.post(`/api/contracts/${c.id}/send`, {});
    expect(sent.status, JSON.stringify(sent.data)).toBe(200);
    expect(sent.data.lang).toBe('hu');
    // the sub-account switches to German later: the sent contract keeps its wording
    await setLang('de');
    const html = await page(new URL(sent.data.url).pathname);
    expect(html).toContain('<html lang="hu">');
    expect(html).toContain('Kötelező érvényű aláírás');
  });

  it('accepts HUF for deals', async () => {
    const pipe = (await t.api.get('/api/pipelines')).data[0];
    const o = await t.api.post('/api/opportunities', { pipeline_id: pipe.id, stage_id: pipe.stages[0].id, name: 'Forint-deal', value: 150000, currency: 'HUF', contact: { first_name: 'Béla', email: 'bela@example.com' } });
    expect(o.status, JSON.stringify(o.data)).toBe(200);
    expect(o.data.currency).toBe('HUF');
  });
});
