import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { transformWithEsbuild } from 'vite';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CATALOG, HANDBOOK, dropStale, englishGaps, fillGaps } from '../scripts/i18n-english';
import { changedTexts, gapsBetween, print, type AllTexts } from '../scripts/i18n-gaps';
import { dataText } from '../server/i18n/data';
import { errorTextOf } from '../server/i18n/errors';
import { ERRORS_EN } from '../server/i18n/errors-en';
import { dueWith, tierOf } from '../server/i18n/lang';
import { overEnglish } from '../server/i18n/fallback';
import { guestT } from '../server/i18n/guest';
import { GUEST_EN } from '../server/i18n/guest-en';
import { GUEST_HU } from '../server/i18n/guest-hu';
import { catalogText } from '../server/i18n/workflow-catalog';
import { WORKFLOW_CATALOG_EN } from '../server/i18n/workflow-catalog-en';

/**
 * A text a language does not have shows in English – in the web app (put in by the build) and in what the server sends –,
 * never empty, never in German; docs/translating.md. The gaps here are made up: the languages may be complete.
 */
const src = [
  "import type { Catalog } from '../registry';",
  '',
  'export default {',
  "  'Kontakte': 'Contatti',",
  "  Alt: 'Vecchio',",
  "  '{n} Kontakte': { one: '{n} contatto', other: '{n} contatti' },",
  "  'Zeile\\nzwei „a“ it\\'s \"q\"': 'x',",
  '} satisfies Catalog;',
  '',
].join('\n');
const en = { Kontakte: 'Contacts', '{n} Kontakte': { one: '{n} contact', other: '{n} contacts' }, 'Zeile\nzwei „a“ it\'s "q"': 'y', 'Neu hier': "What's new", Speichern: 'Save', '{n} Tage': { one: '{n} day', other: '{n} days' } };

const I18N = new URL('../web/src/i18n/', import.meta.url);

describe('the build', () => {
  it('puts the English text where a catalog has none, but not where the core catalog has it', () => {
    const out = fillGaps(src, CATALOG, en, new Set(['Speichern']));
    expect(out).toContain("  'Kontakte': 'Contatti',\n");
    expect(out).toContain("  'Neu hier': 'What\\'s new',\n  '{n} Tage': { en: true, one: '{n} day', other: '{n} days' },\n} satisfies Catalog;");
    expect(out).not.toContain('Speichern');
    expect(fillGaps(out, CATALOG, en, new Set(['Speichern']))).toBe(out);
  });

  it('knows bare keys with umlauts and other letters', () => {
    const own = "export default {\n  Kanäle: 'Canales',\n  Größe: 'Tamaño',\n  $x1: 'x',\n} satisfies Catalog;\n";
    const all = { Kanäle: 'Channels', Größe: 'Size', $x1: 'y' };
    expect(fillGaps(own, CATALOG, all)).toBe(own);
    expect(dropStale(own, CATALOG, { Größe: 'Size', $x1: 'y' }).src).toBe(own.replace("  Kanäle: 'Canales',\n", ''));
  });

  it('never puts English behind a text that is there: no key twice, every text of the files survives', async () => {
    const fill = englishGaps().transform as unknown as (code: string, id: string) => Promise<{ code: string } | null>;
    const load = async (code: string) => {
      const r = await transformWithEsbuild(code, 'catalog.ts', { format: 'esm', sourcemap: false });
      expect(r.warnings.map((w) => w.text)).toEqual([]);
      return (await import(`data:text/javascript;base64,${Buffer.from(r.code).toString('base64')}`)).default as Record<string, unknown>;
    };
    const wrong: string[] = [];
    for (const lang of readdirSync(I18N).filter((d) => !d.includes('.') && !/^(en|catalogs)$/.test(d)))
      for (const file of readdirSync(new URL(`${lang}/`, I18N))) {
        const url = new URL(`${lang}/${file}`, I18N);
        const code = readFileSync(url, 'utf8');
        const built = await fill(code, fileURLToPath(url));
        if (!built || built.code === code) continue;
        const [own, all] = [await load(code), await load(built.code)];
        for (const k of Object.keys(own)) if (JSON.stringify(all[k]) !== JSON.stringify(own[k])) wrong.push(`${lang}/${file}: ${k}`);
      }
    expect(wrong).toEqual([]);
  }, 120_000);

  it('fills the tours the same way, also behind a last line without a comma', () => {
    const tours = "export const HANDBOOK_IT: Record<string, string> = {\n  'Ja': 'Sì'\n};\n";
    expect(fillGaps(tours, HANDBOOK, { Ja: 'Yes', Nein: 'No' })).toBe("export const HANDBOOK_IT: Record<string, string> = {\n  'Ja': 'Sì',\n  'Nein': 'No',\n};\n");
  });

  it('i18n:tidy takes out what English no longer has', () => {
    const r = dropStale(src, CATALOG, en);
    expect(r.removed).toBe(1);
    expect(r.src).toBe(src.replace("  Alt: 'Vecchio',\n", ''));
  });
});

describe('the web app', () => {
  afterEach(() => {
    vi.doUnmock('../web/src/i18n/catalogs/ar.ts');
    vi.doUnmock('../web/src/i18n/catalogs/fr.ts');
    vi.resetModules();
  });
  const app = async (lang: 'ar' | 'fr', loader: (ns: string) => Promise<unknown>) => {
    vi.resetModules();
    vi.doMock(`../web/src/i18n/catalogs/${lang}.ts`, () => ({ default: loader }));
    const i18n = await import('../web/src/i18n');
    await i18n.setLocale(lang, { remember: false, also: ['contacts'] });
    return i18n.tr('contacts');
  };

  it('counts English plural forms the English way, its own forms by its own rule', async () => {
    const t = await app('ar', async () => ({ default: { '{n} Tage': { en: true, one: '{n} day', other: '{n} days' }, '{n} Kontakte': { two: 'جهتا اتصال', few: '{n} جهات', other: '{n} جهة' } } }));
    const days = (n: number) => t.plural(n, { one: '{n} Tag', other: '{n} Tage' });
    expect([0, 1, 2, 3].map(days)).toEqual(['0 days', '1 day', '2 days', '3 days']);
    expect(t.plural(2, { one: '{n} Kontakt', other: '{n} Kontakte' })).toBe('جهتا اتصال');
    expect(t.plural(3, { one: '{n} Kontakt', other: '{n} Kontakte' })).toBe('3 جهات');
  });

  it('shows English when a catalog is missing or does not load – French counts 0 as one, English does not', async () => {
    const t = await app('fr', () => Promise.reject(new Error('offline')));
    expect(t('Neuer Kontakt')).toBe('New contact');
    expect(t.plural(0, { one: '{n} Kontakt', other: '{n} Kontakte' })).toBe('0 contacts');
  });
});

describe('the server', () => {
  it('sends English for messages, data, the workflow catalogue and customer pages', () => {
    const own = { a: 'uno' };
    expect(overEnglish({ a: 'one', b: 'two' }, own)).toEqual({ a: 'uno', b: 'two' });
    expect(overEnglish({ a: 'one' }, own)).toBe(own);
    const dict = { name: 'TEST_TEXTS', en: { 'Neuer Text': 'New text', '{v0} Tage übrig': '{v0} days left' }, es: { 'Neuer Text': 'Texto nuevo' } };
    expect(dataText('Neuer Text', 'es', dict)).toBe('Texto nuevo');
    expect(dataText('3 Tage übrig', 'es', dict)).toBe('3 days left');
    // Italian: a pack without this dictionary (here: not even loaded)
    expect(dataText('Neuer Text', 'it', dict)).toBe('New text');
    expect(errorTextOf('it')!('Kontakt nicht gefunden')).toBe(ERRORS_EN['Kontakt nicht gefunden']);
    expect(catalogText('E-Mail senden', 'it')).toBe(WORKFLOW_CATALOG_EN['E-Mail senden']);
    const only = Object.keys(ERRORS_EN).find((k) => /^[A-Z][^{}]+$/.test(k) && errorTextOf('hu')!(k) === ERRORS_EN[k])!;
    expect(only).toBeTruthy();
    const gap = Object.keys(GUEST_EN).find((k) => !Object.hasOwn(GUEST_HU, k));
    if (gap) expect(guestT('hu')(gap)).toBe(GUEST_EN[gap]);
  });
});

describe('the list of gaps', () => {
  it('names every text a language lacks, with its area', () => {
    const all = (x: Partial<AllTexts>): AllTexts => ({ app: {}, handbook: {}, errors: {}, catalog: {}, data: {}, ...x });
    const english = all({ app: { core: { Ja: 'Yes' }, contacts: { Ja: 'Yes', Neu: 'New' } }, handbook: { Tour: 'Tour' }, errors: { Weg: 'Gone' }, data: { X_TEXTS: { A: 'a' } } });
    expect(gapsBetween(english, all({ app: { core: { Ja: 'Sì' } }, handbook: { Tour: 'Giro' } }))).toEqual([
      { area: 'app/contacts', de: 'Neu' },
      { area: 'server/errors', de: 'Weg' },
      { area: 'server/X_TEXTS', de: 'A' },
    ]);
    expect(gapsBetween(english, english)).toEqual([]);
  });

  it('also names texts whose English changed, until the language has a new translation', () => {
    const all = (errors: Record<string, string>): AllTexts => ({ app: {}, handbook: {}, errors, catalog: {}, data: {} });
    const known = new Set([print('Weg', 'Gone'), print('Da', 'Here')]);
    const en = all({ Weg: 'Deleted', Da: 'Here', Neu: 'New' });
    const own = { it: all({ Weg: 'Andato', Da: 'Qui' }), fr: all({ Da: 'Ici' }) };
    const first = changedTexts(en, own, known);
    expect(first).toEqual([{ de: 'Weg', en: 'Deleted', open: { it: print('Andato') } }]);
    // noted by i18n:tidy: stays open although the new wording is known now, closes with the new translation
    const now = new Set([...known, print('Weg', 'Deleted'), print('Neu', 'New')]);
    expect(changedTexts(en, own, now, first)).toEqual(first);
    expect(changedTexts(en, { it: all({ Weg: 'Eliminato' }) }, now, first)).toEqual([]);
    // a language added later was translated from the new wording
    expect(changedTexts(en, { nl: all({ Weg: 'Verwijderd' }) }, now, first)).toEqual([]);
  });

  it('asks for the first tier with every release, for all languages with the larger ones', () => {
    const langs = ['it', 'uk', 'sw'];
    expect(langs.map(tierOf)).toEqual([1, 1, 2]);
    expect(dueWith('1.1.4', langs)).toEqual(['it', 'uk']);
    expect(dueWith('1.2.0', langs)).toEqual(langs);
  });
});
