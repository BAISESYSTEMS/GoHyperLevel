import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { GUEST_TEXTS } from '../server/i18n/guest-texts.js';
import { acceptGuestLang, guestLangOf, guestT } from '../server/i18n/guest.js';
import { startTestApp } from './helpers.js';
import { DEFAULT_SETTINGS } from '../server/modules/calendars.js';
import { DEFAULT_FOLLOWUP, DEFAULT_NOSHOW, DEFAULT_SMS_REMINDER } from '../server/services/booking-rules.js';
import { sendFollowups } from '../server/services/booking-messages.js';
import { cancelAppointment, rescheduleAppointment } from '../server/services/teamcal-book.js';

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
    const files = ['server/modules/calendars.ts', 'server/services/teamcal-pages.ts', 'server/modules/teamcal-public.ts', 'server/modules/reputation.ts', 'server/modules/contracts.ts', 'server/modules/contract-signers.ts', 'server/services/teamcal-book.ts'];
    const missing: string[] = [];
    for (const f of files) {
      const src = readFileSync(f, 'utf8');
      const keys = [
        ...[...src.matchAll(/\bg(?:\.js)?\('((?:[^'\\]|\\.)*)'/g)].map((m) => m[1]),
        ...[...src.matchAll(/noscriptNotice\('([^']*)', g\)/g)].map((m) => `Bitte JavaScript einschalten, um ${m[1]}.`),
        ...[...src.matchAll(/messagePage\('([^']*)', '([^']*)', (?:g|guestT)/g)].flatMap((m) => [m[1], m[2]]),
      ].map((k) => k.replace(/\\n/g, '\n'));
      for (const k of keys) if (!GUEST_TEXTS[k]) missing.push(`${f}: ${k}`);
    }
    expect(missing).toEqual([]);
    for (const [de, [en, hu]] of Object.entries(GUEST_TEXTS)) {
      // placeholders survive the translation
      // the fallback after | of a merge tag ({{contact.first_name|du}}) is text and may be translated
      const ph = (s: string) => (s.match(/\{\{?[^{}\s]+\}?\}/g) ?? []).map((x) => x.replace(/\|[^}]*\}\}$/, '|}}')).sort().join(',');
      expect(ph(en), de).toBe(ph(de));
      expect(ph(hu), de).toBe(ph(de));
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

  it('every default booking message has an English and a Hungarian text', () => {
    const defaults = [DEFAULT_SETTINGS.confirmation_subject, DEFAULT_SETTINGS.confirmation_body, DEFAULT_SETTINGS.reminder_subject, DEFAULT_SETTINGS.reminder_body, DEFAULT_SMS_REMINDER, ...Object.values(DEFAULT_FOLLOWUP), ...Object.values(DEFAULT_NOSHOW)];
    expect(defaults.filter((d) => !GUEST_TEXTS[d])).toEqual([]);
  });

  it('sends the booking confirmation and the follow-up in the customer-page language, own texts stay', async () => {
    const mails = (cid: string) => t.app.db.all<any>(`SELECT * FROM messages WHERE contact_id = ? AND channel = 'email' ORDER BY created_at, rowid`, cid);
    await setLang('hu');
    const cal = (await t.api.post('/api/calendars', { name: 'Fogászati konzultáció', duration: 30, interval: 30, min_notice: 0, max_days: 30, availability: every, settings: { notify_team: false, reminder_hours: 0, followup: { enabled: true, hours: 1, email: true } } })).data;
    const slots = (await t.api.get(`/api/public/calendars/${cal.slug}/slots?days=7`)).data.days.flatMap((d: any) => d.slots);
    const b = await t.api.post(`/api/public/calendars/${cal.slug}/book`, { start: slots[0], first_name: 'Gáspár', email: 'gaspar@example.com', consent: true });
    expect(b.status, JSON.stringify(b.data)).toBe(200);
    await t.app.events.flush();
    const cid = t.app.db.get<any>(`SELECT contact_id FROM appointments WHERE calendar_id = ?`, cal.id).contact_id;
    const conf = mails(cid).find((m) => m.source === 'Terminbestätigung');
    expect(conf?.subject).toBe('Időpont visszaigazolva: Fogászati konzultáció');
    expect(conf?.body).toContain('Kedves Gáspár!');
    expect(conf?.body).toContain('visszaigazoljuk');
    expect(conf?.body).toMatch(/\d{4}\. \d{2}\. \d{2}\./); // Hungarian date
    expect(conf?.body).not.toContain('Hallo');
    // the follow-up after the appointment
    const end = Date.parse(t.app.db.get<any>(`SELECT end_at FROM appointments WHERE calendar_id = ?`, cal.id).end_at);
    expect(await sendFollowups(t.app, new Date(end + 2 * 3600_000))).toBe(1);
    expect(mails(cid).find((m) => m.source === 'Terminnachfassen')?.subject).toBe('Köszönjük a részvételt: Fogászati konzultáció');
    // a subject of the business's own is not touched
    await t.api.patch(`/api/calendars/${cal.id}`, { settings: { confirmation_subject: 'Látogatás: {{calendar.name}}' } });
    await setLang('en');
    const b2 = await t.api.post(`/api/public/calendars/${cal.slug}/book`, { start: slots[1], first_name: 'Béla', email: 'bela2@example.com', consent: true });
    expect(b2.status, JSON.stringify(b2.data)).toBe(200);
    await t.app.events.flush();
    const cid2 = t.app.db.get<any>(`SELECT contact_id FROM appointments WHERE calendar_id = ? AND start_at = ?`, cal.id, slots[1]).contact_id;
    const conf2 = mails(cid2).find((m) => m.source === 'Terminbestätigung');
    expect(conf2?.subject).toBe('Látogatás: Fogászati konzultáció');
    expect(conf2?.body).toContain('Hello Béla,');
    await setLang('de');
  });

  it('team calendar mails (moved, cancelled) follow the language', async () => {
    const mails = (cid: string) => t.app.db.all<any>(`SELECT * FROM messages WHERE contact_id = ? AND channel = 'email' ORDER BY created_at, rowid`, cid);
    const cal = (await t.api.post('/api/calendars', { name: 'Csapatnap', duration: 60, interval: 60, min_notice: 0, max_days: 30, availability: every, settings: { confirmation_email: false, notify_team: false, reminder_hours: 0 } })).data;
    expect((await t.api.put(`/api/team-calendars/${cal.id}`, { config: {}, members: [] })).status).toBe(200);
    const cid = (await t.api.post('/api/contacts', { first_name: 'Vilma', email: 'vilma.csapat@example.com' })).data.id;
    const start = new Date(Date.now() + 3 * 24 * 3600_000);
    start.setUTCMinutes(0, 0, 0);
    const a = (await t.api.post('/api/appointments', { calendar_id: cal.id, contact_id: cid, start: start.toISOString(), force: true })).data;
    await setLang('hu');
    const row = t.app.db.get<any>('SELECT * FROM appointments WHERE id = ?', a.id);
    const later = new Date(start.getTime() + 24 * 3600_000).toISOString();
    await rescheduleAppointment(t.app, row, later, { by: 'staff' });
    await cancelAppointment(t.app, t.app.db.get<any>('SELECT * FROM appointments WHERE id = ?', a.id), { by: 'staff', reason: 'Betegség' });
    await t.app.events.flush();
    await new Promise((r) => setTimeout(r, 50));
    const cancel = mails(cid).find((m) => m.source === 'Terminabsage');
    expect(cancel?.subject).toBe('Időpont lemondva: Csapatnap');
    expect(cancel?.body).toContain('Jó napot!');
    expect(cancel?.body).toContain('sajnos le kell mondanunk');
    expect(cancel?.body).toContain('Betegség');
    expect(cancel?.body).toContain('Új időpontot itt talál:');
    const moved = mails(cid).find((m) => m.subject?.startsWith('Időpont áthelyezve'));
    expect(moved?.body).toContain('az új időpont:');
    await setLang('de');
  });

  it('accepts HUF for deals', async () => {
    const pipe = (await t.api.get('/api/pipelines')).data[0];
    const o = await t.api.post('/api/opportunities', { pipeline_id: pipe.id, stage_id: pipe.stages[0].id, name: 'Forint-deal', value: 150000, currency: 'HUF', contact: { first_name: 'Béla', email: 'bela@example.com' } });
    expect(o.status, JSON.stringify(o.data)).toBe(200);
    expect(o.data.currency).toBe('HUF');
  });
});
