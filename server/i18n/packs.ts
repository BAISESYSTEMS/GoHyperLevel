import type { TextLang } from './lang.js';

/**
 * Languages whose server texts live in a folder of their own (server/i18n/<lang>/): the messages, the workflow
 * catalogue and the dictionaries of server/i18n/data/, with the same keys as their English versions. Each is about a
 * megabyte of text and an installation uses one or two, so a pack is loaded by the first request that asks for its
 * language: core/app.ts waits for `needLang` before it handles a request. Until then – and if it fails – texts are English
 * (fallback.ts), and so is every text a pack does not have.
 */

export type Texts = Readonly<Record<string, string>>;

/** What server/i18n/<lang>/index.ts exports. */
export interface LangPack {
  /** The messages the server sends when it refuses something (keys of errors-en.ts). */
  readonly errors: Texts;
  /** The workflow catalogue (keys of workflow-catalog-en.ts). */
  readonly catalog: Texts;
  /** The dictionaries of server/i18n/data/, by their names (`AGENT_TEXTS`, `CALC_TEXTS` …). */
  readonly data: Readonly<Record<string, Texts>>;
}

/** English and Spanish are part of the code that uses them (errors-en.ts, data/*.ts); every other language is a pack. */
export type PackLang = Exclude<TextLang, 'en' | 'es'>;

const LOADERS: Record<PackLang, () => Promise<{ default: LangPack }>> = {
  fr: () => import('./fr/index.js'),
  pt: () => import('./pt/index.js'),
  it: () => import('./it/index.js'),
  tr: () => import('./tr/index.js'),
  id: () => import('./id/index.js'),
  hi: () => import('./hi/index.js'),
  ja: () => import('./ja/index.js'),
  ko: () => import('./ko/index.js'),
  ar: () => import('./ar/index.js'),
  nl: () => import('./nl/index.js'),
  uk: () => import('./uk/index.js'),
  pl: () => import('./pl/index.js'),
  sv: () => import('./sv/index.js'),
  th: () => import('./th/index.js'),
  zh: () => import('./zh/index.js'),
  'zh-Hant': () => import('./zh-Hant/index.js'),
  ru: () => import('./ru/index.js'),
  da: () => import('./da/index.js'),
  vi: () => import('./vi/index.js'),
  ro: () => import('./ro/index.js'),
  hu: () => import('./hu/index.js'),
  cs: () => import('./cs/index.js'),
  el: () => import('./el/index.js'),
  nb: () => import('./nb/index.js'),
  he: () => import('./he/index.js'),
  fa: () => import('./fa/index.js'),
  bn: () => import('./bn/index.js'),
};
export const PACK_LANGS = Object.keys(LOADERS) as PackLang[];

const packs = new Map<string, LangPack>();
const loading = new Map<string, Promise<void>>();

/** The texts of a language that is loaded; `undefined` for German, English, Spanish and languages nobody asked for yet. */
export const packOf = (lang: string): LangPack | undefined => packs.get(lang);

/**
 * Loads the texts a language needs. `undefined` when there is nothing to wait for – the normal case, so a request loses
 * no time – otherwise a promise that never rejects: a pack that cannot be loaded leaves the texts English, the next
 * request tries again.
 */
export function needLang(lang: unknown): Promise<void> | undefined {
  if (typeof lang !== 'string' || packs.has(lang) || !Object.hasOwn(LOADERS, lang)) return undefined;
  let p = loading.get(lang);
  if (!p) {
    p = LOADERS[lang as PackLang]()
      .then(
        (m) => void packs.set(lang, m.default),
        (e) => console.error(`[i18n] Sprache „${lang}“ nicht geladen:`, e),
      )
      .finally(() => loading.delete(lang));
    loading.set(lang, p);
  }
  return p;
}
