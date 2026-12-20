import type { App } from "../core/app.js";
import { jsonForScript } from "../core/page.js";
import { makeTranslator, type Translator } from "./translate.js";
import { GUEST_ERRORS_HU, GUEST_TEXTS } from "./guest-texts.js";

/**
 * The language of the pages a sub-account's customers see (booking, reviews, contracts): German, English or Hungarian.
 * Set per sub-account (`settings.guest_lang`, Settings → Company); a contract can override it (`contracts.lang`).
 * German stays the source: the German text in the code is the key of `GUEST_TEXTS`, an unknown text shows in German.
 */
export const GUEST_LANGS = ["de", "en", "hu"] as const;
export type GuestLang = (typeof GUEST_LANGS)[number];

export const isGuestLang = (v: unknown): v is GuestLang =>
  typeof v === "string" && (GUEST_LANGS as readonly string[]).includes(v);

const INTL: Record<GuestLang, string> = {
  de: "de-DE",
  en: "en-GB",
  hu: "hu-HU",
};

/** The sub-account's customer-page language; `override` (a contract's own language) wins when set. */
export function guestLangOf(
  app: App,
  locationId: string | null | undefined,
  override?: unknown,
): GuestLang {
  if (isGuestLang(override)) return override;
  const v = locationId
    ? app.location(locationId)?.settings?.guest_lang
    : undefined;
  return isGuestLang(v) ? v : "de";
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
  vars
    ? s.replace(/\{(\w+)\}/g, (m, k: string) =>
        k in vars ? String(vars[k]) : m,
      )
    : s;

export function guestT(lang: GuestLang = "de"): GuestT {
  const pick = (de: string) => {
    if (lang === "de") return de;
    const row = GUEST_TEXTS[de];
    return row ? row[lang === "en" ? 0 : 1] : de;
  };
  const t = ((de: string, vars?: Record<string, string | number>) =>
    fill(pick(de), vars)) as GuestT;
  t.lang = lang;
  t.intl = INTL[lang];
  t.js = (de, vars) => jsonForScript(t(de, vars));
  return t;
}

let hu: Translator | undefined;
/** Error texts of the public endpoints in Hungarian (header x-pghl-lang: hu, sent by the customer pages). */
export const errorTextHu: Translator = (de) =>
  (hu ??= makeTranslator(GUEST_ERRORS_HU))(de);

/** For pages that belong to no sub-account (an unknown link): the first of de/en/hu the browser asks for, German otherwise. */
export function acceptGuestLang(
  header: string | string[] | undefined,
): GuestLang {
  const list = String(Array.isArray(header) ? header.join(",") : (header ?? ""))
    .split(",")
    .map((p) => {
      const [tag, ...params] = p.trim().split(";");
      const q = params.map((x) => x.trim()).find((x) => x.startsWith("q="));
      return {
        lang: tag.trim().toLowerCase().slice(0, 2),
        q: q ? Number(q.slice(2)) || 0 : 1,
      };
    })
    .filter((x) => x.q > 0)
    .sort((a, b) => b.q - a.q);
  return (
    (list.find((x) => isGuestLang(x.lang))?.lang as GuestLang | undefined) ??
    "de"
  );
}
