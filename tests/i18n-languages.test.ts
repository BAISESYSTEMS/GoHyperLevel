import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { DataDict } from '../server/i18n/data';
import { dataText } from '../server/i18n/data';
import { errorTextOf, errorsOf } from '../server/i18n/errors';
import { ERRORS_EN } from '../server/i18n/errors-en';
import { UI_INTL, UI_LANGS } from '../server/i18n/lang';
import { PACK_LANGS, needLang, packOf } from '../server/i18n/packs';
import { localizeCatalog } from '../server/i18n/workflow-catalog';
import { WORKFLOW_CATALOG_EN } from '../server/i18n/workflow-catalog-en';
import { LOCALES } from '../web/src/i18n/registry';
import { startTestApp } from './helpers';

/**
 * The languages with a folder of their own (server/i18n/<lang>/, docs/translating.md): none of them has a
 * text English does not have (what they lack shows in English) – messages, workflow catalogue, the dictionaries of server/i18n/data/ –, keeps the placeholders, and
 * reaches the browser through the header x-pghl-lang. English and Spanish are covered by the tests of the single areas.
 */

const ROOT = fileURLToPath(new URL('..', import.meta.url));

/** Every dictionary of server/i18n/data/ by the name of its constant. */
const DICTS: Record<string, DataDict> = {};
for (const mod of Object.values(import.meta.glob('../server/i18n/data/*.ts', { eager: true }) as Record<string, Record<string, any>>))
  for (const [name, v] of Object.entries(mod)) if (v && typeof v === 'object' && v.en && v.es) DICTS[name] = v;

const marks = (s: string) => (s.match(/\{\{[^}]*\}\}|\{v?\d+\}|\{\w+\}/g) ?? []).sort().join(' ');
/** Keys English does not have (any more). */
const stale = (own: Record<string, string>, en: Record<string, string>) => Object.keys(own).filter((k) => !Object.hasOwn(en, k));

describe('the list of languages', () => {
  it('is the same on the server and in the web app, with the same formatting', () => {
    expect(Object.keys(LOCALES)).toEqual([...UI_LANGS]);
    expect([...UI_LANGS]).toEqual(['de', 'en', 'es', ...PACK_LANGS]);
    for (const l of UI_LANGS) expect(UI_INTL[l].startsWith(LOCALES[l].intl), l).toBe(true);
  });

  it('every dictionary of server/i18n/data/ carries the name of its constant (the key of the language packs)', () => {
    expect(Object.keys(DICTS).length).toBeGreaterThan(15);
    for (const [name, dict] of Object.entries(DICTS)) expect(dict.name).toBe(name);
  });

  it('nothing has to be loaded for German, English, Spanish and unknown languages', () => {
    for (const l of ['de', 'en', 'es', 'eo', '__proto__', '', undefined, ['fr']]) expect(needLang(l), String(l)).toBeUndefined();
  });
});

describe.each(PACK_LANGS)('%s', (lang) => {
  beforeAll(async () => {
    await needLang(lang);
  }, 60_000);

  it('is loaded once', () => {
    expect(packOf(lang)).toBeDefined();
    expect(needLang(lang)).toBeUndefined();
  });

  it('has no text English does not have', () => {
    const pack = packOf(lang)!;
    expect(stale(pack.errors, ERRORS_EN), 'errors').toEqual([]);
    expect(stale(pack.catalog, WORKFLOW_CATALOG_EN), 'workflow catalogue').toEqual([]);
    for (const [name, own] of Object.entries(pack.data)) expect(stale(own, DICTS[name]?.en ?? {}), name).toEqual([]);
  });

  it('keeps the placeholders and leaves no text empty', () => {
    const pack = packOf(lang)!;
    const wrong: string[] = [];
    for (const [area, own] of Object.entries({ errors: pack.errors, catalog: pack.catalog, ...pack.data })) for (const [de, text] of Object.entries(own)) if (marks(text) !== marks(de) || (de.trim() && !text.trim())) wrong.push(`${area}: ${de.slice(0, 80)} → ${text.slice(0, 80)}`);
    expect(wrong).toEqual([]);
  });

  it('translates messages, names inside messages, the workflow catalogue and data', () => {
    const errors = errorsOf(lang);
    const say = errorTextOf(lang)!;
    expect(say('Kontakt nicht gefunden')).toBe(errors['Kontakt nicht gefunden']);
    expect(say('Kontakt nicht gefunden')).not.toBe('Kontakt nicht gefunden');
    expect(say('Tage: 1 bis 90')).toMatch(/1.*90/);
    // a value that stays German keeps the whole message German
    expect(say('Die Hausnummer der Firma fehlt')).toBe('Die Hausnummer der Firma fehlt');
    const step = localizeCatalog({ label: 'E-Mail senden', type: 'send_email' }, lang) as { label: string; type: string };
    expect(step).toEqual({ label: packOf(lang)!.catalog['E-Mail senden'] ?? WORKFLOW_CATALOG_EN['E-Mail senden'], type: 'send_email' });
    const [name, dict] = Object.entries(DICTS).find(([n]) => n === 'STATUS_TEXTS')!;
    const key = Object.keys(dict.en)[0];
    expect(dataText(key, lang, dict)).toBe(packOf(lang)!.data[name][key] ?? dict.en[key]);
  });

  it('has its handbook in docs/ – and the other guides as far as they are translated –, each with the language switcher on top', () => {
    for (const page of ['handbook', 'academy', 'ai-assistant', 'growth', 'werkstatt']) {
      const file = join(ROOT, `docs/${page}.${lang}.md`);
      if (page === 'handbook') expect(existsSync(file), file).toBe(true);
      if (!existsSync(file)) continue;
      const first = readFileSync(file, 'utf8').split('\n', 1)[0];
      expect(first, file).toContain(`**${LOCALES[lang].name}**`);
      expect(first, file).toContain(`](${page}.md)`);
    }
  });
});

describe('over HTTP', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
  });
  afterAll(() => t.close());

  it('the first request in a language already gets its texts, every other client keeps German', async () => {
    expect((await t.api.get('/api/contacts/nope')).data.error).toBe('Kontakt nicht gefunden');
    for (const lang of PACK_LANGS) {
      const r = await t.api.get('/api/contacts/nope', { 'x-pghl-lang': lang });
      expect(r.status).toBe(404);
      expect(r.data.error, lang).toBe(packOf(lang)!.errors['Kontakt nicht gefunden']);
    }
    expect((await t.api.get('/api/contacts/nope', { 'x-pghl-lang': 'eo' })).data.error).toBe('Kontakt nicht gefunden');
  });

  it('the academy opens a guide in the language of the app, the English page where there is none, and lists each page once', async () => {
    const en = (await t.api.get('/api/academy/docs/growth?lang=en')).data.markdown as string;
    for (const lang of PACK_LANGS) {
      const r = await t.api.get(`/api/academy/docs/growth?lang=${lang}`);
      expect(r.status, lang).toBe(200);
      const own = join(ROOT, `docs/growth.${lang}.md`);
      expect(r.data.markdown, lang).toBe(existsSync(own) ? readFileSync(own, 'utf8') : en);
      if (!existsSync(own)) continue;
      // … also when it is opened by its own name
      expect((await t.api.get(`/api/academy/docs/growth.${lang}`)).data.markdown, lang).toBe(r.data.markdown);
    }
    expect((await t.api.get('/api/academy/docs/growth?lang=xx')).data.markdown).toBe(en);
    expect((await t.api.get('/api/academy/docs/growth.xx')).status).toBe(404);
    const list = (await t.api.get('/api/academy/docs')).data as string[];
    expect(list).toContain('growth');
    expect(list.filter((n) => /\.(?!de$)[a-z]{2,3}(-[A-Z][a-z]{3})?$/.test(n))).toEqual([]);
  });
});
