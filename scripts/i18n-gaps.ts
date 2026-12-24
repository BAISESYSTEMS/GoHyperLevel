import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { UI_LANGS } from '../server/i18n/lang.js';

/** What English has and another language does not: these texts show in English (docs/translating.md). Used by i18n-check.mjs. */
type Texts = Record<string, any>;
export interface AllTexts {
  /** Namespace → catalog. */
  app: Record<string, Texts>;
  handbook: Texts;
  errors: Texts;
  catalog: Texts;
  /** Dictionary of server/i18n/data/ → texts. */
  data: Record<string, Texts>;
}
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const load = (path: string): Promise<Record<string, any>> => import(pathToFileURL(join(ROOT, path)).href);

/**
 * Which English wording the translations were made from. A German text that changes is a new key, so it is missing by itself; a
 * text whose English changes keeps its key. i18n-sources.txt therefore holds a fingerprint of every pair of German and English,
 * i18n-changed.json the changed ones and which languages still have the old translation (with its fingerprint: a new
 * translation closes the entry). `npm run i18n:tidy` keeps both up to date.
 */
export interface Changed {
  de: string;
  en: string;
  /** Language → fingerprint of the translation made from the former wording. */
  open: Record<string, string>;
}
export const SOURCES = join(ROOT, 'scripts/i18n-sources.txt');
export const CHANGED = join(ROOT, 'scripts/i18n-changed.json');
export const print = (...x: unknown[]) => createHash('sha1').update(JSON.stringify(x)).digest('base64url').slice(0, 8);
const names = (dir: string) => readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.ts'));

async function web(lang: string) {
  const app: Record<string, Texts> = {};
  for (const f of names(`web/src/i18n/${lang}`)) app[f.slice(0, -3)] = (await load(`web/src/i18n/${lang}/${f}`)).default;
  return { app, handbook: (await load(`web/src/tour/handbook.${lang}.ts`)).default.texts as Texts };
}
async function dicts(lang: 'en' | 'es') {
  const data: Record<string, Texts> = {};
  for (const f of names('server/i18n/data')) for (const [name, d] of Object.entries(await load(`server/i18n/data/${f}`))) if (d && typeof d === 'object' && d.en && d.es) data[name] = d[lang];
  return data;
}
export const englishTexts = async (): Promise<AllTexts> => ({
  ...(await web('en')),
  errors: (await load('server/i18n/errors-en.ts')).ERRORS_EN,
  catalog: (await load('server/i18n/workflow-catalog-en.ts')).WORKFLOW_CATALOG_EN,
  data: await dicts('en'),
});
export async function textsOf(lang: string): Promise<AllTexts> {
  if (lang === 'es') return { ...(await web('es')), errors: (await load('server/i18n/errors-es.ts')).ERRORS_ES, catalog: (await load('server/i18n/workflow-catalog-es.ts')).WORKFLOW_CATALOG_ES, data: await dicts('es') };
  return { ...(await web(lang)), ...(await load(`server/i18n/${lang}/index.ts`)).default };
}

export interface Gap {
  area: string;
  de: string;
  /** The English text changed after the translation was made. */
  changed?: true;
}
export function gapsBetween(en: AllTexts, own: AllTexts): Gap[] {
  const missing = (area: string, a: Texts, b: Texts | undefined, also?: Texts) => Object.keys(a).filter((k) => !(b && Object.hasOwn(b, k)) && !(also && Object.hasOwn(also, k))).map((de) => ({ area, de }));
  return [
    ...Object.entries(en.app).flatMap(([ns, t]) => missing(`app/${ns}`, t, own.app[ns], own.app.core)),
    ...missing('handbook', en.handbook, own.handbook),
    ...missing('server/errors', en.errors, own.errors),
    ...missing('server/workflow-catalog', en.catalog, own.catalog),
    ...Object.entries(en.data).flatMap(([name, t]) => missing(`server/${name}`, t, own.data[name])),
  ];
}
/** Every text of a language by area. */
export const areas = (t: AllTexts): [string, Texts][] => [...Object.entries(t.app).map(([ns, x]): [string, Texts] => [`app/${ns}`, x]), ['handbook', t.handbook], ['server/errors', t.errors], ['server/workflow-catalog', t.catalog], ...Object.entries(t.data).map(([n, x]): [string, Texts] => [`server/${n}`, x])];

/** The texts whose English changed: the entries still open in `before`, and those whose pair of German and English is not in `known`. */
export function changedTexts(en: AllTexts, own: Record<string, AllTexts>, known: ReadonlySet<string>, before: readonly Changed[] = []): Changed[] {
  const out = new Map<string, Changed>();
  const byLang = Object.entries(own).map(([l, t]) => [l, new Map(areas(t))] as const);
  const text = (x: unknown) => (typeof x === 'string' ? x : JSON.stringify(x));
  const old = new Map(before.map((c) => [print(c.de, c.en), c]));
  for (const [area, texts] of areas(en)) for (const [de, e] of Object.entries(texts)) {
    const id = print(de, text(e));
    const was = old.get(id);
    if (known.has(id) && !was) continue;
    for (const [l, t] of byLang) {
      const has = t.get(area)?.[de];
      if (has === undefined) continue;
      const now = print(has);
      if (was ? was.open[l] !== now : known.has(id)) continue;
      const c = out.get(id) ?? { de, en: text(e), open: {} };
      c.open[l] = now;
      out.set(id, c);
    }
  }
  return [...out.values()];
}
export const known = () => new Set(existsSync(SOURCES) ? readFileSync(SOURCES, 'utf8').split('\n').filter(Boolean) : []);
export const changedBefore = (): Changed[] => (existsSync(CHANGED) ? JSON.parse(readFileSync(CHANGED, 'utf8')) : []);

/** Language → what is open: texts it does not have, and texts whose English changed since. */
export async function gaps(langs: readonly string[] = UI_LANGS.filter((l) => l !== 'de' && l !== 'en')): Promise<Record<string, Gap[]>> {
  const en = await englishTexts();
  const own: Record<string, AllTexts> = {};
  for (const l of langs) own[l] = await textsOf(l);
  const changed = changedTexts(en, own, known(), changedBefore());
  return Object.fromEntries(langs.map((l) => [l, [...gapsBetween(en, own[l]), ...changed.filter((c) => c.open[l]).map((c): Gap => ({ area: 'changed', de: c.de, changed: true }))]]));
}
