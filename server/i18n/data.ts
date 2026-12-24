import type { IncomingMessage } from 'node:http';
import { errorTextOf } from './errors.js';
import { overEnglish } from './fallback.js';
import { isTextLang, type TextLang } from './lang.js';
import { packOf, type Texts } from './packs.js';
import { fill, makeTranslator, type Translator } from './translate.js';

/**
 * Texts the server builds for the web app's screens – catalogue names and descriptions, status lines, hints, labels of
 * built-in presets – in the app's language. Each area keeps a dictionary German → English and Spanish under
 * server/i18n/data/ (keys are the German texts in the code; `{v0}`, `{v1}` … stand for the values of a template
 * literal, see translate.ts); the other languages have theirs in server/i18n/<lang>/data.ts (packs.ts). A route passes
 * its answer through `localizeData` with the names of the fields that hold such texts, or a single text through
 * `dataText`. Only known texts are replaced, so names people typed and stored values stay as they are. Requests without
 * the header x-pghl-lang (other clients, the API) keep German.
 */
export type DataLang = TextLang;

/** What goes into a gap instead of its value. */
export type Gap = (value: string, lang: DataLang) => string;

/** One area's texts: the German text → its English and its Spanish version (same keys in both). */
export interface DataDict {
  /** 'data': what fills the gaps of these texts is data (a contact's name, the value of a variable) and goes in as it is. */
  readonly values?: 'data';
  /** With `values: 'data'`: the gaps that hold a word of the server after all, by German text and the number of the gap (`{v1}` is 1). */
  readonly gaps?: Readonly<Record<string, Readonly<Record<number, Gap>>>>;
  /** The constant's name – the key of this area in the language packs. */
  readonly name: string;
  readonly en: Texts;
  readonly es: Texts;
}

/** The language the web app asked for (header x-pghl-lang), or null for German and for every other client. */
export function dataLang(req: IncomingMessage | undefined): DataLang | null {
  const lang = req?.headers['x-pghl-lang'];
  return isTextLang(lang) ? lang : null;
}

/** An area's texts in one language, English where it has none. */
export const textsOf = (dict: DataDict, lang: DataLang): Texts => (lang === 'en' ? dict.en : overEnglish(dict.en, lang === 'es' ? dict.es : packOf(lang)?.data[dict.name]));

/** By dictionary and language: two languages can share the English texts, but not what goes into a gap. The texts are others once a pack is loaded. */
const translators = new WeakMap<DataDict, Partial<Record<DataLang, { map: Texts; t: Translator }>>>();

function translator(dict: DataDict, lang: DataLang): Translator {
  const map = textsOf(dict, lang);
  const known = translators.get(dict) ?? {};
  translators.set(dict, known);
  if (known[lang]?.map === map) return known[lang].t;
  const t = makeTranslator(map as Record<string, string>, {
    keepValues: dict.values === 'data',
    gap: dict.gaps && ((de, i, value) => dict.gaps?.[de]?.[i]?.(value, lang) ?? value),
  });
  known[lang] = { map, t };
  return t;
}

/** One text in the requested language (unchanged for German and for texts the dictionary does not know). */
export function dataText(text: string, lang: DataLang | null, dict: DataDict): string {
  return lang && text ? translator(dict, lang)(text) : text;
}

/** A text by its key, with its values: for a caller that knows both, so nothing has to be found in the German text. */
export function dataSentence(key: string, values: readonly string[], lang: DataLang, dict: DataDict): string {
  return fill(textsOf(dict, lang)[key] ?? key, values);
}

/**
 * A copy of `value` with the strings in the named fields translated (also strings in arrays under such a field).
 * Other fields are walked into but left alone, so ids, stored values and user data keep their text.
 */
export function localizeData<T>(value: T, lang: DataLang | null, dict: DataDict, fields: readonly string[]): T {
  return lang ? mapFields(value, translator(dict, lang), fields) : value;
}

/**
 * The same for error texts an answer carries inside (the `error` of a log row or of an import line): they come from the
 * error dictionaries. core/app.ts translates the answer's own `error` and every `last_error`.
 */
export function localizeErrors<T>(value: T, lang: DataLang | null, fields: readonly string[] = ['error']): T {
  const t = lang && errorTextOf(lang);
  return t ? mapFields(value, t, fields) : value;
}

/** Plain objects, and database rows (they have no prototype). */
const isRecord = (v: object): boolean => {
  const p = Object.getPrototypeOf(v);
  return p === null || p === Object.prototype;
};

function mapFields<T>(value: T, t: Translator, fields: readonly string[]): T {
  const names = new Set(fields);
  const walk = (v: unknown, translate: boolean): unknown => {
    if (typeof v === 'string') return translate ? t(v) : v;
    if (Array.isArray(v)) return v.map((x) => walk(x, translate));
    if (v && typeof v === 'object' && isRecord(v)) {
      const out: Record<string, unknown> = {};
      for (const [k, x] of Object.entries(v)) out[k] = walk(x, names.has(k));
      return out;
    }
    return v;
  };
  return walk(value, false) as T;
}
