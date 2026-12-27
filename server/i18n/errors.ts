import { ERRORS_EN, errorText } from './errors-en.js';
import { ERRORS_ES } from './errors-es.js';
import { ERRORS_HU } from './errors-hu.js';
import { overEnglish } from './fallback.js';
import { isTextLang, type TextLang } from './lang.js';
import { packOf, type Texts } from './packs.js';
import { makeTranslator, type Translator } from './translate.js';

/** The translators of the error texts, one per interface language. */
const TRANSLATORS = new Map<string, Translator>([['en', errorText]]);
/** The languages whose messages are part of the code; the others are packs. */
const BUILT_IN: Record<string, Texts> = { es: ERRORS_ES };
/** Messages of the customer pages (guest.ts) that are part of the code: they are there before the pack is, and go before it. */
const GUEST: Record<string, Texts> = { hu: ERRORS_HU };

/** The messages a language has itself; `undefined` until its pack is loaded. */
function ownErrors(lang: string): Texts | undefined {
  if (Object.hasOwn(BUILT_IN, lang)) return BUILT_IN[lang];
  const pack = packOf(lang)?.errors;
  return pack && Object.hasOwn(GUEST, lang) ? { ...pack, ...GUEST[lang] } : pack;
}

/** The messages the server sends when it refuses something: the German text → its version in `lang`, English where it has none. */
export const errorsOf = (lang: TextLang): Texts => overEnglish(ERRORS_EN, lang === 'en' ? undefined : (ownErrors(lang) ?? GUEST[lang]));

/** Translates an error text into the language of a request; `undefined` for German, other clients and unknown languages. */
export function errorTextOf(lang: string): Translator | undefined {
  const known = TRANSLATORS.get(lang);
  if (known) return known;
  const own = ownErrors(lang);
  // a language that is not loaded (yet) speaks English (its customer pages their own) and is asked for again next time
  if (!own) return Object.hasOwn(GUEST, lang) ? makeTranslator(overEnglish(ERRORS_EN, GUEST[lang]) as Record<string, string>) : isTextLang(lang) ? errorText : undefined;
  const t = makeTranslator(overEnglish(ERRORS_EN, own) as Record<string, string>);
  TRANSLATORS.set(lang, t);
  return t;
}
