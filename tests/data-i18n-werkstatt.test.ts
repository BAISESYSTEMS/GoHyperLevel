import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { WERKSTATT_TEXTS, sandboxReason, werkstattEffort, werkstattScopes, werkstattText } from '../server/i18n/data/werkstatt.js';
import { SCOPES } from '../server/services/werkstatt/manifest.js';
import { startTestApp } from './helpers.js';

/**
 * Werkstatt (workshop) and Marktplatz (marketplace) in English and Spanish: the server sends its own texts (example plugins,
 * permissions, categories, check results, notes of the dry run) in the language of the web app (header x-pghl-lang) and German
 * to every other client; keys, ids, scopes, counts and states stay as they are.
 */
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
const GERMAN = /[äöüÄÖÜß]|\b(der|die|das|und|nicht|ist|für|von|mit|bei|kein|keine)\b/i;

let t: Awaited<ReturnType<typeof startTestApp>>;

beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
  expect((await t.api.put('/api/werkstatt/policy', { who: 'everyone', approval: false, budget_usd: 50 })).status).toBe(200);
});
afterAll(() => t.close());

describe('the Werkstatt dictionary', () => {
  it('has the same keys in English and Spanish with the same placeholders', () => {
    const keys = Object.keys(WERKSTATT_TEXTS.en);
    expect(keys.length).toBeGreaterThan(350);
    expect(Object.keys(WERKSTATT_TEXTS.es)).toEqual(keys);
    const ph = (s: string) => (s.match(/\{v\d\}/g) ?? []).sort().join();
    expect(keys.filter((k) => ph(k) !== ph(WERKSTATT_TEXTS.en[k]) || ph(k) !== ph(WERKSTATT_TEXTS.es[k]))).toEqual([]);
    expect(keys.filter((k) => !WERKSTATT_TEXTS.en[k].trim() || !WERKSTATT_TEXTS.es[k].trim())).toEqual([]);
  });

  it('covers every permission label and hint', () => {
    const texts = Object.values(SCOPES).flatMap((s) => [s.label, s.hint]);
    expect(texts.filter((x) => !(x in WERKSTATT_TEXTS.en))).toEqual([]);
    expect(texts.filter((x) => !(x in WERKSTATT_TEXTS.es))).toEqual([]);
  });

  it('translates a check result line by line and a sandbox reason part by part; German stays as it is', () => {
    const check = 'Die Prüfung hat Probleme gefunden:\n- eval() ist nicht erlaubt.';
    expect(werkstattText(check, null)).toBe(check);
    expect(werkstattText(check, 'en')).toBe('The check found problems:\n- eval() is not allowed.');
    expect(werkstattText(check, 'es')).toBe('La comprobación encontró problemas:\n- eval() no está permitido.');
    const reason = 'Die KI ist nicht eingerichtet.; API-Schlüssel';
    expect(sandboxReason(reason, null)).toBe(reason);
    expect(sandboxReason(reason, 'en')).toBe('AI is not set up.; API key');
    const effort = { level: 'high', label: 'hoch', note: 'medium → high (Mindeststufe der Werkstatt).' };
    expect(werkstattEffort(effort, null)).toBe(effort);
    expect(werkstattEffort(effort, 'en')).toEqual({ level: 'high', label: 'high', note: 'medium → high (the Workshop’s minimum level).' });
    const rows = [{ key: 'contacts:read', label: SCOPES['contacts:read'].label, hint: SCOPES['contacts:read'].hint }];
    expect(werkstattScopes(rows, 'en')[0]).toMatchObject({ key: 'contacts:read', label: 'Read contacts' });
    expect(werkstattScopes(rows, null)).toEqual(rows);
  });
});

describe('Werkstatt in the language of the web app', () => {
  it('sends the example plugins translated and keeps keys, scopes and the install state', async () => {
    const de = (await t.api.get('/api/plugins/examples')).data;
    const en = (await t.api.get('/api/plugins/examples', EN)).data;
    const es = (await t.api.get('/api/plugins/examples', ES)).data;
    const shape = (list: any[]) => list.map((e) => [e.key, e.icon, e.installed, e.scopes.map((s: any) => [s.key, s.risk, s.write])]);
    expect(shape(en)).toEqual(shape(de));
    expect(shape(es)).toEqual(shape(de));
    const birthday = (list: any[]) => list.find((e) => e.name === 'Geburtstags-Erinnerungen' || e.name === 'Birthday reminders' || e.name === 'Recordatorios de cumpleaños');
    expect(birthday(de).name).toBe('Geburtstags-Erinnerungen');
    expect(birthday(en).name).toBe('Birthday reminders');
    expect(birthday(es).name).toBe('Recordatorios de cumpleaños');
    // every German name, description, wish, permission text and entry title has a translation (same position in both answers)
    const texts = (list: any[]) =>
      list.flatMap((e) => [e.name, e.description, e.wish, ...e.scopes.flatMap((s: any) => [s.label, s.hint]), ...Object.values(e.entries).flat().filter(Boolean).map((x: any) => x.title ?? x.label ?? '')]);
    const [d, e, s] = [texts(de), texts(en), texts(es)];
    expect(e.length).toBe(d.length);
    expect(d.filter((x, i) => x && GERMAN.test(x) && e[i] === x)).toEqual([]);
    expect(d.filter((x, i) => x && GERMAN.test(x) && s[i] === x)).toEqual([]);
  });

  it('sends the dry run notes and problems translated; policy, estimate and the number of problems stay the same', async () => {
    const body = { text: 'Ich möchte meine Deals als Ampel sehen.' };
    const de = (await t.api.post('/api/werkstatt/dry-run', body)).data;
    const en = (await t.api.post('/api/werkstatt/dry-run', body, EN)).data;
    const es = (await t.api.post('/api/werkstatt/dry-run', body, ES)).data;
    expect(de.note).toBe('Trockenlauf: Es wurde keine KI angefragt, nichts gespeichert und nichts verbraucht.');
    expect(en.note).toBe('Dry run: no AI was asked, nothing was saved and nothing was used.');
    expect(GERMAN.test(es.note)).toBe(false);
    for (const x of [en, es]) {
      expect([x.ok, x.policy, x.estimate, x.prompt, x.location, x.problems.length, x.warnings.length]).toEqual([de.ok, de.policy, de.estimate, de.prompt, de.location, de.problems.length, de.warnings.length]);
    }
    expect(en.problems.filter((p: string) => GERMAN.test(p))).toEqual([]);
    expect(es.problems.filter((p: string) => GERMAN.test(p))).toEqual([]);
  });

  it('sends the status for the page translated and German without the header', async () => {
    const de = (await t.api.get('/api/werkstatt/me')).data;
    const en = (await t.api.get('/api/werkstatt/me', EN)).data;
    const es = (await t.api.get('/api/werkstatt/me', ES)).data;
    for (const x of [en, es]) {
      expect([x.can_build, x.who, x.approval, x.needs_approval, x.budget, x.server_logic, x.admin, x.names]).toEqual([de.can_build, de.who, de.approval, de.needs_approval, de.budget, de.server_logic, de.admin, de.names]);
      expect(x.license.features.map((f: any) => f.id)).toEqual(de.license.features.map((f: any) => f.id));
      // the AI problem itself is translated for every route by core/app.ts; the hint under it by the Werkstatt
      expect(!!x.ai_hint).toBe(!!de.ai_hint);
      if (x.ai_hint) expect(x.ai_hint).not.toBe(de.ai_hint);
    }
    const de2 = (await t.api.get('/api/werkstatt/me')).data;
    expect(de2).toEqual(de);
  });
});

describe('Marktplatz in the language of the web app', () => {
  it('sends the category names translated and keeps keys and counts', async () => {
    const de = (await t.api.get('/api/marktplatz')).data;
    const en = (await t.api.get('/api/marktplatz', EN)).data;
    const es = (await t.api.get('/api/marktplatz', ES)).data;
    const keys = (r: any) => r.categories.map((c: any) => [c.key, c.count]);
    expect(keys(en)).toEqual(keys(de));
    expect(keys(es)).toEqual(keys(de));
    const label = (r: any, l: string) => r.categories.find((c: any) => c.label === l);
    const sales = de.categories.find((c: any) => c.label === 'Vertrieb & Deals');
    expect(sales).toBeTruthy();
    expect(label(en, 'Sales & opportunities')?.key).toBe(sales.key);
    expect(label(es, 'Ventas y oportunidades')?.key).toBe(sales.key);
    expect(en.categories.filter((c: any) => GERMAN.test(c.label))).toEqual([]);
    expect(es.categories.filter((c: any) => GERMAN.test(c.label))).toEqual([]);
    expect([en.can_install, en.names, en.plugins.length]).toEqual([de.can_install, de.names, de.plugins.length]);
  });
});
