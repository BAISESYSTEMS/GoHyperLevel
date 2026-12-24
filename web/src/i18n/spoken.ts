import { LOCALES } from './registry';

/**
 * The languages the companion, the focus page and their spoken replies have texts in (`L(de, en, es)` in companion/spoken.ts
 * …). A UI language without such texts speaks English there until its entries exist: add the language here and the compiler
 * lists every table that still needs entries (docs/translating.md → "Adding a language"). The server has the same list in
 * server/i18n/lang.ts.
 */
export type SpokenLang = 'de' | 'en' | 'es';

export const SPOKEN_INTL: Record<SpokenLang, string> = { de: 'de-DE', en: 'en-GB', es: 'es-ES' };

export const spokenOf = (locale: string): SpokenLang => (locale in SPOKEN_INTL ? (locale as SpokenLang) : locale in LOCALES ? 'en' : 'de');
