import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cardQrSvg, cleanCard, cleanLook, cleanScan, cleanUrl, merged, signatureHtml, telHref, vcard } from '../server/services/bizcards-model.js';
import { guestT } from '../server/i18n/guest.js';
import { cardPage } from '../server/services/bizcards-page.js';
import { startTestApp, type TestApp } from './helpers.js';

const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

describe('business cards: pure parts', () => {
  it('keeps only web links and own or https pictures', () => {
    expect(cleanUrl('example.com')).toBe('https://example.com');
    expect(cleanUrl('javascript:alert(1)')).toBe('');
    expect(cleanUrl('data:text/html,x')).toBe('');
    const c = cleanCard({ name: 'A', photo_url: 'https://portal.example.com/uploads/abc.png', banner_url: 'http://x.example/a.png', links: [{ kind: 'x', url: 'x.com/a' }, { kind: 'evil', url: 'javascript:1' }] });
    expect(c.photo_url).toBe('/uploads/abc.png');
    expect(c.banner_url).toBe('');
    expect(c.links).toEqual([{ kind: 'x', url: 'https://x.com/a' }]);
    expect(cleanLook({}).accent).toBe('#2563eb');
    expect(cleanLook({ accent: 'red;}' }).accent).toBe('#2563eb');
  });
  it('writes a vCard address books can read', () => {
    const v = vcard(cleanCard({ name: 'Ana Maria Sample', title: 'Owner', company: 'Sample, Inc; East', phone: '(555) 010-1234 x5', email: 'ana@example.com' }), 'https://p.example/card/ana');
    expect(v).toContain('N:Sample;Ana Maria;;;');
    expect(v).toContain('ORG:Sample\\, Inc\\; East');
    expect(v).toContain('TEL;TYPE=CELL,VOICE:5550101234\r\n');
    expect(v.split('\r\n').every((l) => Buffer.byteLength(l) <= 75)).toBe(true);
    expect(telHref('+49 (30) 123-45')).toBe('+493012345');
    expect(telHref('+1 (555) 010-1234 ext 5')).toBe('+15550101234');
  });
  it('escapes everything on the public page and in the signature', () => {
    const look = cleanLook({ company: '<b>Co</b>' });
    const card = merged(cleanCard({ name: '"><script>x</script>', bio: '<img onerror=1>', phone: '5550101234' }), look);
    const page = cardPage({ card, look, slug: 'a', url: 'https://p.example/card/a', source: 'link', ticket: 't', preview: false }, guestT('en'));
    const withBooking = cardPage({ card: { ...card, book_url: 'https://p.example/book/x' }, look, slug: 'a', url: 'https://p.example/card/a', source: 'link', ticket: 't', preview: false }, guestT('en'));
    expect(withBooking).toMatch(/href="https:\/\/p\.example\/book\/x"[^]*?Meet/);
    expect(withBooking).not.toMatch(/>\s*Book\s*</);
    expect(page).not.toContain('<script>x');
    expect(page).not.toContain('<img onerror');
    const sig = signatureHtml(card, look, 'https://p.example/card/a?s=signature', 'https://p.example', guestT('en'));
    expect(sig).not.toContain('<b>Co');
    expect(sig).toContain('My business card');
    expect(sig).not.toContain('Book a meeting');
  });
  it('draws a code and reads model answers carefully', () => {
    expect(cardQrSvg('https://p.example/card/a?s=qr', '#2563eb')).toMatch(/^<svg .*<\/svg>$/);
    expect(cleanScan({ name: 'Bo Lee Park', email: 'BO@EXAMPLE.COM ', phone: '12', extra: 1 })).toEqual({ first_name: 'Bo', last_name: 'Lee Park', company: '', title: '', phone: '', email: 'bo@example.com', website: '' });
  });
});

describe('business cards: portal', () => {
  let t: TestApp;
  let me: string;
  let api: Record<'get' | 'post' | 'put' | 'status', (...a: any[]) => Promise<any>>;
  beforeEach(async () => {
    t = await startTestApp();
    await t.setup();
    api = { get: async (p) => (await t.api.get(p)).data, post: async (p, d) => (await t.api.post(p, d)).data, put: async (p, d) => (await t.api.put(p, d)).data, status: async (m, p, d) => (await (m === 'PUT' ? t.api.put(p, d) : t.api.post(p, d))).status };
    me = t.app.db.get<{ id: string }>('SELECT id FROM users')!.id;
  });
  afterEach(async () => {
    vi.useRealTimers();
    await t.close();
  });
  const contacts = () => t.app.db.all<any>('SELECT * FROM contacts');
  const tagsOf = async (id: string) => JSON.stringify(await api.get(`/api/contacts/${id}`));
  /** Opens the page and answers with the stamp of its form, old enough to be sent. */
  const ticket = async (slug: string) => {
    const page = await (await fetch(`${t.base}/card/${slug}`)).text();
    return page.match(/"k":"([^"]+)"/)![1];
  };
  const send = (slug: string, body: any) => fetch(`${t.base}/api/public/cards/${slug}/exchange`, { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': 'Mozilla/5.0' }, body: JSON.stringify(body) });
  const later = (ms: number) => {
    const real = Date.now();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(real + ms);
  };

  it('makes, copies, edits and deletes cards', async () => {
    const a = await api.post('/api/cards', {});
    expect(a.label).toBe('Hauptkarte');
    expect(a.data.email).toContain('@');
    const saved = await api.put(`/api/cards/${a.id}`, { data: { title: 'Owner', phone: '555-010-1234' }, meeting_at: 'Expo' });
    expect(saved.data).toMatchObject({ title: 'Owner', email: a.data.email });
    const b = await api.post('/api/cards', {});
    expect(b.slug).not.toBe(a.slug);
    expect(b.data.title).toBe('Owner');
    expect(await api.status('PUT', `/api/cards/${a.id}`, { data: { website: 'javascript:1' } })).toBe(400);
    // Any meeting link: on the card and in the signature.
    await api.put(`/api/cards/${a.id}`, { data: { book_url: 'cal.example.com/me' } });
    expect(await (await fetch(`${t.base}/card/${a.slug}`)).text()).toContain('href="https://cal.example.com/me"');
    expect((await api.get(`/api/cards/${a.id}/signature`)).html).toMatch(/cal\.example\.com\/me[^]*Treffen vereinbaren/);
    await t.api.del(`/api/cards/${b.id}`);
    expect((await api.get('/api/cards')).cards).toHaveLength(1);
    expect((await fetch(`${t.base}/card/${b.slug}`)).status).toBe(404);
    expect((await fetch(`${t.base}/card/${b.slug}/contact.vcf`)).status).toBe(404);
    expect(await api.status('PUT', `/api/cards/${b.id}`, { label: 'x' })).toBe(404);
    expect((await api.get('/api/cards/team')).people[0].cards).toHaveLength(1);
    // Recoverable: the row stays, and its address is free for the next card.
    expect(t.app.db.get<any>('SELECT * FROM bizcards WHERE id = ?', b.id).deleted_at).not.toBe('');
    expect((await api.post('/api/cards', {})).slug).toBe(b.slug);
  });

  it('shows the public page in the customer-page language and errors in the language of the app', async () => {
    const c = await api.post('/api/cards', { label: 'Main card' });
    expect(c.label).toBe('Main card');
    const page = async () => (await fetch(`${t.base}/card/${c.slug}`)).text();
    expect(await page()).toContain('<html lang="de">');
    await t.api.patch('/api/location', { settings: { guest_lang: 'en' } });
    expect(await page()).toMatch(/<html lang="en">[^]*Exchange contacts/);
    expect((await api.get(`/api/cards/${c.id}/signature`)).html).toContain('My business card');
    expect(await (await fetch(`${t.base}/card/nope`, { headers: { 'accept-language': 'en' } })).text()).toContain('Card not found');
    const en = { 'x-pghl-lang': 'en' };
    expect((await t.api.post('/api/cards/scan/save', { first_name: 'Bo' }, en)).data.error).toBe('Please enter an email address or a phone number');
    expect((await t.api.post('/api/cards/scan', { data: PNG }, en)).data.unavailable).toContain('No AI that can read pictures');
  });

  it('serves the public page, the vCard, the code and the signature', async () => {
    const c = await api.post('/api/cards', {});
    await api.put(`/api/cards/${c.id}`, { data: { phone: '555-010-1234', links: [{ kind: 'linkedin', url: 'linkedin.com/in/x' }] } });
    const page = await (await fetch(`${t.base}/card/${c.slug}?s=qr`)).text();
    expect(page).toContain('Kontakte austauschen');
    expect(page).toContain('tel:5550101234');
    const v = await fetch(`${t.base}/card/${c.slug}/contact.vcf?s=qr`, { headers: { 'user-agent': 'Mozilla/5.0' } });
    expect(v.headers.get('content-type')).toContain('text/vcard');
    expect(await v.text()).toContain('BEGIN:VCARD');
    expect((await api.get(`/api/cards/${c.id}/stats`)).sources).toEqual({ qr: { open: 0, save: 1, exchange: 0 } });
    expect((await api.get(`/api/cards/${c.id}/signature`)).html).toContain('/card-icon/linkedin.png');
    const icon = await fetch(`${t.base}/card-icon/linkedin.png`);
    expect(Buffer.from(await icon.arrayBuffer()).subarray(1, 4).toString()).toBe('PNG');
    expect((await fetch(`${t.base}/card-icon/constructor.png`)).status).toBe(404);
  });

  it('turns details sent back into one lead owned by the cardholder', async () => {
    const c = await api.post('/api/cards', {});
    await api.put(`/api/cards/${c.id}`, { meeting_at: 'Spring Expo' });
    const k = await ticket(c.slug);
    const body = { k, s: 'signature', first_name: 'Ana', last_name: 'Sample', email: 'ana@example.com', phone: '555-010-9999', company: 'Sample Inc', note: 'Call me' };
    expect((await send(c.slug, body)).status).toBe(429); // faster than a person
    later(5_000);
    expect((await send(c.slug, { ...body, k: 'zzzzzzzz.forged' })).status).toBe(400);
    expect((await send(c.slug, { ...body, email: '', phone: '' })).status).toBe(400);
    expect((await send(c.slug, { ...body, first_name: 'Buy https://spam.example' })).status).toBe(400);
    expect((await send(c.slug, { ...body, _hp: 'bot' })).status).toBe(200);
    expect(contacts()).toHaveLength(0);

    expect(await (await send(c.slug, body)).json()).toEqual({ ok: true });
    expect(await (await send(c.slug, body)).json()).toEqual({ ok: true });
    const list = contacts();
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ first_name: 'Ana', email: 'ana@example.com', assigned_to: me, source: 'Visitenkarte' });
    const text = await tagsOf(list[0].id);
    expect(text).toContain('business-card');
    expect(text.toLowerCase()).toContain('met: spring expo');
    expect(t.app.db.all('SELECT * FROM notes')).toHaveLength(1);
    const s = await api.get(`/api/cards/${c.id}/stats`);
    expect(s.sources.signature.exchange).toBe(1);
    expect((await api.get('/api/cards')).leads).toMatchObject([{ via: 'exchange', met_at: 'Spring Expo' }]);
  });

  it('never overwrites a contact that is already there', async () => {
    const other = await api.post('/api/contacts', { first_name: 'Ana', last_name: 'Real', email: 'ana@example.com', phone: '+15550107777' });
    t.app.db.run('UPDATE contacts SET assigned_to = NULL WHERE id = ?', other.id);
    const c = await api.post('/api/cards', {});
    const k = await ticket(c.slug);
    later(5_000);
    await send(c.slug, { k, first_name: 'Hacker', last_name: 'X', email: 'ana@example.com', phone: '5550100000', company: 'New Co' });
    const list = contacts();
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ first_name: 'Ana', last_name: 'Real', phone: '+15550107777', company: 'New Co' });
  });

  it('counts visits, but not link previews', async () => {
    const c = await api.post('/api/cards', {});
    const seen = (ua: string) => fetch(`${t.base}/api/public/cards/${c.slug}/seen`, { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': ua }, body: '{"s":"email"}' });
    await seen('Mozilla/5.0 (iPhone)');
    await seen('Slackbot 1.0');
    expect((await api.get(`/api/cards/${c.id}/stats`)).sources).toEqual({ email: { open: 1, save: 0, exchange: 0 } });
  });

  it('scans a paper card with the AI of the portal, or says why not', async () => {
    expect((await api.post('/api/cards/scan', { data: PNG })).unavailable).toContain('keine KI');
    expect(await api.status('POST', '/api/cards/scan', { data: 'data:image/svg+xml;base64,PHN2Zz4=' })).toBe(400);
    const save = await api.post('/api/cards/scan/save', { first_name: 'Bo', last_name: 'Lee', company: 'Lee Co', title: 'CEO', email: 'bo@example.com', met_at: 'Fair', note: 'Nice' });
    expect(save).toMatchObject({ created: true, name: 'Bo Lee' });
    const twice = await api.post('/api/cards/scan/save', { first_name: 'Robert', email: 'bo@example.com', phone: '555-010-2222' });
    expect(twice).toMatchObject({ created: false, contact_id: save.contact_id, name: 'Bo Lee' });
    expect(contacts()).toHaveLength(1);
    expect(contacts()[0].phone).toContain('5550102222');
    expect(await api.status('POST', '/api/cards/scan/save', { first_name: 'Bo' })).toBe(400);
  });

  it('lets only owners and admins touch team cards and the look', async () => {
    const mine = await api.post('/api/cards', {});
    const loc = t.app.db.get<{ id: string }>('SELECT id FROM locations')!.id;
    const user = await api.post('/api/users', { name: 'Mia Member', email: 'mia@example.com', password: 'a-long-Passw0rd!', role: 'member', locations: [loc], permissions: ['contacts'] });
    const theirs = await api.post('/api/cards', { user_id: user.id ?? user.user?.id });
    expect(theirs.data.name).toBe('Mia Member');
    expect((await api.get('/api/cards/team')).people.find((p: any) => p.name === 'Mia Member').cards).toHaveLength(1);
    expect((await api.put('/api/cards/look', { accent: '#112233', company: 'Co' })).accent).toBe('#112233');

    const login = await fetch(`${t.base}/api/auth/login`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-pghl': '1' }, body: JSON.stringify({ email: 'mia@example.com', password: 'a-long-Passw0rd!' }) });
    const cookie = login.headers.get('set-cookie')!.split(';')[0];
    const as = (method: string, path: string, body?: any) => fetch(t.base + path, { method, headers: { cookie, 'x-pghl': '1', 'x-location-id': loc, 'content-type': 'application/json' }, body: body && JSON.stringify(body) });
    const own = (await (await as('GET', '/api/cards')).json()) as any;
    expect(own.manages).toBe(false);
    expect(own.cards).toHaveLength(1);
    expect((await as('GET', '/api/cards/team')).status).toBe(403);
    expect((await as('PUT', '/api/cards/look', { accent: '#000000' })).status).toBe(403);
    expect((await as('PUT', `/api/cards/${mine.id}`, { label: 'x' })).status).toBe(404);
    expect((await as('POST', '/api/cards', { user_id: me })).status).toBe(403);
  });
});
