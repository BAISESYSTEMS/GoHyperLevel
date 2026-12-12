import { useEffect, useState } from 'react';
import type { Tour } from './types';

/**
 * The tours in the UI language. The tour texts are German; handbook.en.ts and handbook.es.ts translate every one of them
 * (keyed by the German text, like the app's catalogs). The tour card and the „?“ help load only the dictionary of the
 * language that is on – each is several hundred kB – and show German until it has arrived.
 */

type Dict = Record<string, string>;
export type Translate = (s: string) => string;

const LOADERS: Record<'en' | 'es', () => Promise<Dict>> = {
  en: () => import('./handbook.en').then((m) => m.HANDBOOK_EN),
  es: () => import('./handbook.es').then((m) => m.HANDBOOK_ES),
};
const dicts: Partial<Record<'en' | 'es', Dict>> = {};
const fns = new WeakMap<Dict, Translate>();
const german: Translate = (s) => s;

const translateWith = (d: Dict): Translate => {
  let f = fns.get(d);
  if (!f) {
    f = (s: string) => d[s] ?? s;
    fns.set(d, f);
  }
  return f;
};

/** The translator for the UI language; `null` while its dictionary is still loading. Stable per language. */
export function useTourTranslator(locale: string): Translate | null {
  const lang = locale === 'en' || locale === 'es' ? locale : null;
  const [, setLoaded] = useState(0);
  useEffect(() => {
    if (!lang || dicts[lang]) return;
    let live = true;
    void LOADERS[lang]().then((d) => {
      dicts[lang] = d;
      if (live) setLoaded((n) => n + 1);
    });
    return () => {
      live = false;
    };
  }, [lang]);
  if (!lang) return german;
  const d = dicts[lang];
  return d ? translateWith(d) : null;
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
