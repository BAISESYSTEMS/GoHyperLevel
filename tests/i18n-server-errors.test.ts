import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers.js';
import { ERRORS_EN, errorText } from '../server/i18n/errors-en.js';
import { PERMISSIONS } from '../server/core/permissions.js';

/** Error answers ({ error: … }) follow the web app's language (header x-pghl-lang); every other client keeps German. */

let t: Awaited<ReturnType<typeof startTestApp>>;
beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
});
afterAll(async () => {
  await t.close();
});

describe('error messages', () => {
  it('stay German by default and turn English with x-pghl-lang: en, field names included', async () => {
    const de = await t.api.get('/api/contacts/nope');
    expect(de.status).toBe(404);
    expect(de.data.error).toBe('Kontakt nicht gefunden');
    const en = await t.api.get('/api/contacts/nope', { 'x-pghl-lang': 'en' });
    expect(en.data.error).toBe('Contact not found');
    const missing = await t.api.post('/api/tags', {}, { 'x-pghl-lang': 'en' });
    expect(missing.status).toBe(400);
    expect(missing.data.error).not.toMatch(/fehlt|[äöüß]/);
  });

  it('a request without sign-in gets “Not signed in” in English', async () => {
    const r = await fetch(t.base + '/api/me', { headers: { 'x-pghl': '1', 'x-pghl-lang': 'en' } });
    expect(r.status).toBe(401);
    expect((await r.json()).error).toBe('Not signed in');
  });

  it('translates exact texts, templates and field names, and never mixes the two languages', () => {
    expect(errorText('Betreff fehlt')).toBe('Subject is missing');
    expect(errorText('„Telefon“ muss eine Zahl sein')).toBe('“Phone” must be a number');
    expect(errorText('Nicht angemeldet')).toBe('Not signed in');
    expect(errorText('Zu viele Anfragen')).toBe('Too many requests');
    expect(errorText('Tage: 1 bis 90')).toBe('Days: 1 to 90');
    // a name in quotes may be in any language …
    expect(errorText('Es gibt schon eine Sammlung mit dem Pfad „über-uns“')).toBe('There is already a collection with the path “über-uns”');
    // … any other value that stays German keeps the whole message German
    expect(errorText('Die Hausnummer der Firma fehlt')).toBe('Die Hausnummer der Firma fehlt');
    expect(errorText('Etwas völlig Unbekanntes')).toBe('Etwas völlig Unbekanntes');
    // a very long text is not matched against the patterns (their gaps backtrack)
    const long = `Kein Zugriff auf „${'a'.repeat(3000)}“`;
    expect(errorText(long)).toBe(long);
  });

  it('translates a list part by part, also when a part looks like the end of a pattern', () => {
    expect(errorText('Kunde: Ort fehlt · Kunde: Name fehlt')).toBe('Customer: town is missing · Customer: name is missing');
    expect(errorText('Für die ZUGFeRD-Rechnung fehlt noch etwas: Jede Position braucht eine Bezeichnung · Kunde: Name fehlt')).toBe('Something is still missing for the ZUGFeRD invoice: Every item needs a description · Customer: name is missing');
    // a part nobody knows stays, the others do not
    expect(errorText('Etwas völlig Unbekanntes · Kunde: Name fehlt')).toBe('Etwas völlig Unbekanntes · Customer: name is missing');
  });

  it('translates the field name a check puts into its message', () => {
    expect(errorText('Fälligkeit: bitte als JJJJ-MM-TT angeben')).not.toMatch(/bitte|Fälligkeit/);
    expect(errorText('Rücklastschrift-Gebühr (Cent): zwischen 0 und 5000')).toBe('Returned debit fee (cents): between 0 and 5000');
    expect(errorText('Höchstdauer (Minuten): 1 bis 30')).toBe('Maximum duration (minutes): 1 to 30');
    expect(errorText('Brevo antwortet 401: Key not found')).toBe('Brevo answers 401: Key not found');
    expect(errorText('Budgets entfernt nur die Leitung')).toBe('Only management removes budgets');
  });

  it('translates the last error a connection kept, for the web app only', async () => {
    t.app.db.insert('ads_accounts', { location_id: t.api.location, platform: 'meta', last_error: 'Kontakt nicht gefunden', updated_at: '2026-01-01T00:00:00.000Z' });
    const meta = async (headers?: Record<string, string>) => (await t.api.get('/api/ads/accounts', headers)).data.find((x: any) => x.platform === 'meta').last_error;
    expect(await meta()).toBe('Kontakt nicht gefunden');
    expect(await meta({ 'x-pghl-lang': 'en' })).toBe('Contact not found');
  });

  it('names every area of the access rights in English (a new area needs its line)', () => {
    const same = ['Dashboard', 'Opportunities', 'Social Planner'];
    for (const label of Object.values(PERMISSIONS)) {
      expect(label in ERRORS_EN || same.includes(label), `${label}: add it to server/i18n/errors-en.ts`).toBe(true);
      expect(errorText(`Kein Zugriff auf „${label}“`), label).toMatch(/^No access to “.+”$/);
    }
    expect(errorText('Kein Zugriff auf „Aufgaben & Projekte“')).toBe('No access to “Tasks & projects”');
  });

  it('the catalogue keeps placeholders and has no long dashes', () => {
    for (const [de, en] of Object.entries(ERRORS_EN)) {
      expect(en.match(/\{v\d\}/g)?.sort(), de).toEqual(de.match(/\{v\d\}/g)?.sort());
      expect(en, de).not.toMatch(/—/);
    }
  });
});
