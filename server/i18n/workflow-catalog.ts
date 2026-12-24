import type { IncomingMessage } from 'node:http';
import { dataText } from './data.js';
import { WORKFLOW_OPTION_TEXTS } from './data/workflow-options.js';
import { overEnglish } from './fallback.js';
import { isTextLang, type TextLang } from './lang.js';
import { packOf, type Texts } from './packs.js';
import { WORKFLOW_CATALOG_EN } from './workflow-catalog-en.js';
import { WORKFLOW_CATALOG_ES } from './workflow-catalog-es.js';

/**
 * The workflow catalogue (GET /api/workflow-catalog: triggers, actions, their fields and docs) in the web app's
 * language. The catalogue is written in German; workflow-catalog-en.ts and workflow-catalog-es.ts translate its texts,
 * keyed by the German text, and so does server/i18n/<lang>/workflow-catalog.ts for the other languages. The labels of the
 * select options and the other small texts of the forms are in data/workflow-options.ts. Only requests from the web app
 * in another language (header x-pghl-lang) get a translation – the AI workflow builder, MCP and API clients keep the
 * German catalogue they were made for.
 */

export type CatalogLang = TextLang;

/** English stands in for a text the language does not have. */
const textsOf = (lang: CatalogLang): Texts => (lang === 'en' ? WORKFLOW_CATALOG_EN : overEnglish(WORKFLOW_CATALOG_EN, lang === 'es' ? WORKFLOW_CATALOG_ES : packOf(lang)?.catalog));
/** The properties that hold text for people; everything else (types, keys, sample payloads, option values) stays as it is. */
const TEXT_KEYS = new Set(['label', 'summary', 'doc', 'hint', 'placeholder', 'help', 'description', 'title', 'note']);
/** Small texts with a dictionary of their own (data/workflow-options.ts), like the labels of `options`. */
const OPTION_KEYS = new Set(['needs', 'addLabel', 'app', 'sig']);

/** The language a catalogue request asks for, or null for German. */
export function catalogLang(req: IncomingMessage | undefined): CatalogLang | null {
  const lang = req?.headers['x-pghl-lang'];
  return isTextLang(lang) ? lang : null;
}

/** One catalogue text in the language, or the German text when the catalogue does not know it. */
export function catalogText(text: string, lang: CatalogLang | null): string {
  return lang ? (textsOf(lang)[text] ?? text) : text;
}

/** The label of a select option (and the like): its own dictionary first, then the catalogue's. */
export function optionText(text: string, lang: CatalogLang | null): string {
  const own = dataText(text, lang, WORKFLOW_OPTION_TEXTS);
  return own === text ? catalogText(text, lang) : own;
}

/** `[value, label]` pairs: only the label is text. A plain list of strings holds values and stays as it is. */
const isPairs = (v: unknown): v is [string, string][] => Array.isArray(v) && v.every((o) => Array.isArray(o) && o.length === 2 && typeof o[1] === 'string');

/** A copy of a catalogue entry (or the whole catalogue) with its texts translated; unknown texts stay German. */
export function localizeCatalog<T>(value: T, lang: CatalogLang | null): T {
  if (!lang) return value;
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (!v || typeof v !== 'object') return v;
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
      if (k === 'sample') out[k] = x;
      else if (k === 'options' && isPairs(x)) out[k] = x.map(([value, label]) => [value, optionText(label, lang)]);
      else if (typeof x === 'string' && TEXT_KEYS.has(k)) out[k] = catalogText(x, lang);
      else if (typeof x === 'string' && OPTION_KEYS.has(k)) out[k] = optionText(x, lang);
      else out[k] = walk(x);
    }
    return out;
  };
  return walk(value) as T;
}
