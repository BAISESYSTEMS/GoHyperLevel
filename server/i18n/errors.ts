import { ERRORS_EN, errorText } from './errors-en.js';
import { ERRORS_ES, errorTextEs } from './errors-es.js';
import { errorTextHu } from './errors-hu.js';
import type { TextLang } from './lang.js';
import { packOf, type Texts } from './packs.js';
import { makeTranslator, type Translator } from './translate.js';

/** The translators of the error texts: the interface languages, and Hungarian for the customer pages (guest.ts). */
const TRANSLATORS = new Map<string, Translator>([
  ['en', errorText],
  ['es', errorTextEs],
  ['hu', errorTextHu],
]);

const NONE: Texts = {};
/** The messages the server sends when it refuses something: the German text → its version in `lang`. */
export const errorsOf = (lang: TextLang): Texts => (lang === 'en' ? ERRORS_EN : lang === 'es' ? ERRORS_ES : (packOf(lang)?.errors ?? NONE));

/** Translates an error text into the language of a request; `undefined` for German, other clients and unknown languages. */
export function errorTextOf(lang: string): Translator | undefined {
  let t = TRANSLATORS.get(lang);
  if (!t) {
    const pack = packOf(lang);
    if (pack) TRANSLATORS.set(lang, (t = makeTranslator(pack.errors)));
  }
  return t;
}
