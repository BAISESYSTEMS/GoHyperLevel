import type { App } from '../core/app.js';
import { jsonForScript } from '../core/page.js';
import { GUEST_EN } from './guest-en.js';
import { GUEST_HU } from './guest-hu.js';

/**
 * The language of the pages a sub-account's customers see (booking, reviews, contracts): German, English or Hungarian.
 * Set per sub-account (`settings.guest_lang`, Settings → Company); a contract can override it (`contracts.lang`, fixed
 * when the contract is sent). German stays the source: the German text in the code is the key of the dictionaries
 * (one per language: guest-en.ts, guest-hu.ts), a text a dictionary
 * does not have shows in English. A new language is a new dictionary
 * plus a line in GUEST_LANGS, INTL and DICTS.
 */
export const GUEST_LANGS = ['de', 'en', 'hu'] as const;
export type GuestLang = (typeof GUEST_LANGS)[number];

export const isGuestLang = (v: unknown): v is GuestLang => typeof v === 'string' && (GUEST_LANGS as readonly string[]).includes(v);

const INTL: Record<GuestLang, string> = { de: 'de-DE', en: 'en-GB', hu: 'hu-HU' };
const DICTS: Record<Exclude<GuestLang, 'de'>, Record<string, string>> = { en: GUEST_EN, hu: GUEST_HU };

/** The dictionary of a language (German has none: its texts are the keys). */
export const guestDict = (lang: Exclude<GuestLang, 'de'>): Record<string, string> => DICTS[lang];

/** The sub-account's customer-page language; `override` (a contract's own language) wins when set. */
export function guestLangOf(app: App, locationId: string | null | undefined, override?: unknown): GuestLang {
  if (isGuestLang(override)) return override;
  const v = locationId ? app.location(locationId)?.settings?.guest_lang : undefined;
  return isGuestLang(v) ? v : 'de';
}

export type GuestT = {
  /** The text in the page's language; `{name}` in the text is filled from `vars`. */
  (de: string, vars?: Record<string, string | number>): string;
  lang: GuestLang;
  /** BCP 47 locale for Intl / toLocale…String. */
  intl: string;
  /** The text as a JavaScript string literal, safe inside a <script> block. */
  js: (de: string, vars?: Record<string, string | number>) => string;
};

const fill = (s: string, vars?: Record<string, string | number>) =>
  vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;

export function guestT(lang: GuestLang = 'de'): GuestT {
  const dict = lang === 'de' ? undefined : DICTS[lang];
  const t = ((de: string, vars?: Record<string, string | number>) => fill(dict?.[de] ?? (dict && GUEST_EN[de]) ?? de, vars)) as GuestT;
  t.lang = lang;
  t.intl = INTL[lang];
  t.js = (de, vars) => jsonForScript(t(de, vars));
  return t;
}

/** For pages that belong to no sub-account (an unknown link): the first of the customer-page languages the browser asks for, German otherwise. */
export function acceptGuestLang(header: string | string[] | undefined): GuestLang {
  const list = String(Array.isArray(header) ? header.join(',') : (header ?? ''))
    .split(',')
    .map((p) => {
      const [tag, ...params] = p.trim().split(';');
      const q = params.map((x) => x.trim()).find((x) => x.startsWith('q='));
      return { lang: tag.trim().toLowerCase().slice(0, 2), q: q ? Number(q.slice(2)) || 0 : 1 };
    })
    .filter((x) => x.q > 0)
    .sort((a, b) => b.q - a.q);
  return (list.find((x) => isGuestLang(x.lang))?.lang as GuestLang | undefined) ?? 'de';
}
