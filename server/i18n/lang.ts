/**
 * Languages the server writes texts in – the one place that knows them (docs/translating.md → "Adding a language").
 *
 * UI_LANGS: the interface languages of the web app (web/src/i18n/registry.ts has the same list with their names).
 *           German is the source; English and Spanish texts stand next to the German ones (errors-en.ts, data/*.ts),
 *           every further language has a folder of its own (server/i18n/<lang>/), loaded on demand by packs.ts.
 * Lang:     the languages in which the companion, the briefings, the focus page and their spoken replies have texts
 *           in the code (`L(de, en, es)`, `Record<Lang, …>`). A UI language outside this list speaks English there
 *           (`spokenOf`) until its entries exist – add the language here and the compiler lists every table that
 *           still needs its entries.
 */

export const UI_LANGS = ['de', 'en', 'es', 'fr', 'pt', 'it', 'tr', 'id', 'hi', 'ja', 'ko', 'ar', 'nl', 'uk', 'pl', 'sv', 'th', 'zh', 'zh-Hant', 'ru', 'da', 'vi', 'ro', 'hu', 'cs', 'el', 'nb', 'he', 'fa', 'bn'] as const;
export type UiLang = (typeof UI_LANGS)[number];
/** The languages texts are translated into: every interface language but German, the source. */
export type TextLang = Exclude<UiLang, 'de'>;
export const TEXT_LANGS = UI_LANGS.filter((l): l is TextLang => l !== 'de');
export const isTextLang = (v: unknown): v is TextLang => v !== 'de' && (UI_LANGS as readonly unknown[]).includes(v);

/** Formatting locale of each interface language (numbers, money, dates). Arabic: western digits and the Gregorian calendar, like the rest of the app. */
export const UI_INTL: Record<UiLang, string> = {
  de: 'de-DE',
  en: 'en-GB',
  es: 'es-ES',
  fr: 'fr-FR',
  pt: 'pt-BR',
  it: 'it-IT',
  tr: 'tr-TR',
  id: 'id-ID',
  hi: 'hi-IN',
  ja: 'ja-JP',
  ko: 'ko-KR',
  ar: 'ar-AE-u-ca-gregory-nu-latn',
  nl: 'nl-NL',
  uk: 'uk-UA',
  pl: 'pl-PL',
  sv: 'sv-SE',
  th: 'th-TH-u-ca-gregory-nu-latn',
  zh: 'zh-CN',
  'zh-Hant': 'zh-TW',
  ru: 'ru-RU',
  da: 'da-DK',
  vi: 'vi-VN',
  ro: 'ro-RO',
  hu: 'hu-HU',
  cs: 'cs-CZ',
  el: 'el-GR',
  nb: 'nb-NO',
  he: 'he-IL-u-ca-gregory-nu-latn',
  fa: 'fa-IR-u-ca-gregory-nu-latn',
  bn: 'bn-BD-u-nu-latn',
};

export const SPOKEN_LANGS = ['de', 'en', 'es'] as const;
export type Lang = (typeof SPOKEN_LANGS)[number];

/** Formatting locale of each language (numbers, money, dates) and the voice/recognition locale. */
export const INTL: Record<Lang, string> = { de: 'de-DE', en: 'en-GB', es: 'es-ES' };
/** The language's name in German, as the AI prompts name it ("Schreib auf …"). */
export const LANG_NAME_DE: Record<Lang, string> = { de: 'Deutsch', en: 'Englisch', es: 'Spanisch' };
/** … with the form of address ("per du", "per tú"), for prompts that fix it. */
export const LANG_ADDRESS_DE: Record<Lang, string> = { de: 'Deutsch, per du', en: 'Englisch', es: 'Spanisch, per tú' };

/** Any UI language code → the language the companion texts exist in (English when there are none yet), `null` for no language. */
export const spokenOf = (v: unknown): Lang | null =>
  (SPOKEN_LANGS as readonly unknown[]).includes(v) ? (v as Lang) : (UI_LANGS as readonly unknown[]).includes(v) ? 'en' : null;

/** `L(de, en, es)` for one language; further languages hand their text as extra arguments later. */
export const langPick =
  (lang: Lang) =>
  (de: string, en: string, es: string): string =>
    ({ de, en, es })[lang] ?? de;

/**
 * How closely a language is kept up (docs/translating.md → "Which languages are updated when"): these get their new texts
 * with every release, all others with the larger ones (1.2, 1.3, 2.0) and show new texts in English until then. The only
 * place that knows it; `npm run i18n:check` goes by it.
 */
const EVERY_RELEASE: readonly string[] = ['de', 'en', 'es', 'fr', 'pt', 'it', 'tr', 'id', 'hi', 'ja', 'ko', 'ar', 'zh', 'uk', 'nl', 'pl', 'sv', 'th', 'ru', 'da', 'vi'];
export const tierOf = (lang: string): 1 | 2 => (EVERY_RELEASE.includes(lang) ? 1 : 2);
/** The languages a version updates: 1.1.4 → the first tier, 1.2.0 → all. */
export const dueWith = (version: string, langs: readonly string[] = UI_LANGS): string[] => langs.filter((l) => tierOf(l) === 1 || /^\d+\.\d+(\.0)?$/.test(version));
