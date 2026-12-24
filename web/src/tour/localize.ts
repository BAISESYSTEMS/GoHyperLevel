import { use, useEffect, useState } from 'react';
import type { Tour } from './types';

/**
 * The tours in the UI language. The tour texts are German; handbook.<lang>.ts translates every one of them (keyed by the
 * German text, like the app's catalogs). Each file is several hundred kB, so only the one of the language that is on is
 * loaded: the tour card and the „?“ help show German until it has arrived, the Akademie waits for it.
 */

/** What handbook.<lang>.ts exports. */
export interface HandbookPack {
  /** Every German text of the tours → its translation. */
  texts: Record<string, string>;
  /** The menu's names in the handbook („Einstellungen → Telefonie“): the first part of a route … */
  sections: Record<string, string>;
  /** … and the tab: `settings/telephony`. */
  tabs: Record<string, string>;
  words: HandbookWords;
}

/** The handbook's fixed wording around the tour texts, with placeholders for the values. */
export interface HandbookWords {
  /** {n}, {title} */
  chapter: string;
  /** {m}; `…Agency` for a tour only the agency can see */
  minutes: string;
  minutesAgency: string;
  howTo: string;
  learned: string;
  more: string;
  /** {brand} */
  title: string;
  /** {brand}, {chapters}, {hours} */
  intro: string;
  tip: string;
  contents: string;
  appendix: string;
  appendixIntro: string;
  /** {steps}, {m} */
  tour: string;
  tourAgency: string;
}

export type Translate = (s: string) => string;

const packs = new Map<string, HandbookPack>();
type Tracked = Promise<void> & { status?: 'fulfilled'; value?: undefined };
const DONE: Tracked = Object.assign(Promise.resolve(), { status: 'fulfilled' as const, value: undefined });
const loads = new Map<string, Tracked>();

/** The tour texts of a language that is loaded (`loadHandbook`); `undefined` for German. */
export const handbookPack = (lang: string): HandbookPack | undefined => packs.get(lang);

/** Loads a language's tour texts once. German has none to load. A file that does not load leaves the tours German until the page is reloaded;
 * a text it does not have is English (the build puts it there: scripts/i18n-english.ts). */
export function loadHandbook(lang: string): Promise<void> {
  if (lang === 'de') return DONE;
  let p = loads.get(lang);
  if (!p) {
    // React's use() reads `status` synchronously once the file is there (the same pattern as useT's catalogs)
    const done = () => void Object.assign(p!, { status: 'fulfilled', value: undefined });
    p = (import(`./handbook.${lang}.ts`) as Promise<{ default: HandbookPack }>).then(
      (m) => {
        packs.set(lang, m.default);
        done();
      },
      done,
    );
    loads.set(lang, p);
  }
  return p;
}

/** In a component: waits for the language's tour texts inside the Suspense boundary. */
export const useHandbookTexts = (lang: string): void => use(loadHandbook(lang));

const fns = new WeakMap<HandbookPack, Translate>();
const german: Translate = (s) => s;

const translateWith = (p: HandbookPack): Translate => {
  let f = fns.get(p);
  if (!f) {
    f = (s: string) => p.texts[s] ?? packs.get('en')?.texts[s] ?? s;
    fns.set(p, f);
  }
  return f;
};

/** The translator for the UI language; `null` while its dictionary is still loading. Stable per language. */
export function useTourTranslator(lang: string): Translate | null {
  const [, setLoaded] = useState(0);
  useEffect(() => {
    if (lang === 'de' || packs.has(lang)) return;
    let live = true;
    void loadHandbook(lang).then(() => live && setLoaded((n) => n + 1));
    return () => {
      live = false;
    };
  }, [lang]);
  if (lang === 'de') return german;
  const p = packs.get(lang);
  if (p) return translateWith(p);
  return loads.get(lang)?.status === 'fulfilled' ? german : null;
}

/**
 * The tour with every text the card shows translated. A step that waits for a particular success message waits for any
 * success message instead – the message itself is translated by the page, not by the tour.
 */
export function translateTour(t: Tour, tr: Translate): Tour {
  const opt = (s: string | undefined) => (s === undefined ? undefined : tr(s));
  return {
    ...t,
    title: tr(t.title),
    summary: tr(t.summary),
    learned: t.learned.map(tr),
    docs: t.docs && { ...t.docs, label: tr(t.docs.label) },
    steps: t.steps.map((s) => ({
      ...s,
      title: tr(s.title),
      text: tr(s.text),
      do: opt(s.do),
      missing: opt(s.missing),
      demo: s.demo && { ...s.demo, label: opt(s.demo.label) },
      wait: s.wait && typeof s.wait.toast === 'string' ? { ...s.wait, toast: true } : s.wait,
    })),
  };
}
