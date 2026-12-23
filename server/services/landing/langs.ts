/**
 * The languages of the landing page. A language stands here once its file (services/landing/<code>.ts) is complete: from then on it has
 * its own address, stands in the menu, in hreflang and in the sitemap. German and English live in landing-copy.ts and its
 * neighbours, every other language in one file with all blocks (see pack.ts). English is the primary page at `/`.
 */
export const LANDING_LANGS = ['en', 'de', 'es', 'fr', 'pt', 'it', 'tr', 'id', 'hi', 'ja', 'ko', 'ar'] as const;
export type Lang = (typeof LANDING_LANGS)[number];
/** The languages with a file of their own. */
export type PackLang = Exclude<Lang, 'de' | 'en'>;

/** Each language in its own words, for the menu. */
export const LANG_NAMES: Record<string, string> = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  pt: 'Português',
  it: 'Italiano',
  tr: 'Türkçe',
  id: 'Bahasa Indonesia',
  hi: 'हिन्दी',
  ja: '日本語',
  ko: '한국어',
  ar: 'العربية',
};
export const isRtl = (l: string) => l === 'ar';
/** How a currency is written: "$" is the real's sign in Brazil, so Portuguese says US$. */
export const currencySign = (locale: string): 'symbol' | 'narrowSymbol' => (locale.startsWith('pt') ? 'symbol' : 'narrowSymbol');
/** Arabic writes prices like the English page ($97, not 97 US$), as its running text does. */
export const priceLocale = (locale: string) => (locale.startsWith('ar') ? 'en-US' : locale);
/** In Arabic a left-to-right mark keeps the sign in front of the number. */
export const pricePrefix = (locale: string) => (locale.startsWith('ar') ? '\u200E' : '');
/** A price in a language: always this function, so that all pages write it the same way. */
export const formatPrice = (locale: string, currency: string, amount: number, frac?: number) =>
  pricePrefix(locale) +
  new Intl.NumberFormat(priceLocale(locale), { style: 'currency', currency, currencyDisplay: currencySign(locale), minimumFractionDigits: frac ?? (amount % 1 ? 2 : 0), maximumFractionDigits: frac ?? 2 }).format(amount);
/** The first part of a language's addresses: '' for English, '/de' for German … */
export const langPrefix = (l: Lang) => (l === 'en' ? '' : `/${l}`);
/** The home page of a language. */
export const langHome = (l: Lang) => langPrefix(l) || '/';
