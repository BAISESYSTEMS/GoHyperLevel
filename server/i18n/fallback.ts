import type { Texts } from './packs.js';

/**
 * A language's texts with the English ones behind them: a text nobody has translated yet shows in English, never empty and
 * never in German (docs/translating.md). The web app's files are filled the same way when it is built (scripts/i18n-english.ts).
 */
const merged = new WeakMap<Texts, WeakMap<Texts, Texts>>();
export function overEnglish(en: Texts, own: Texts | undefined): Texts {
  if (!own) return en;
  let byOwn = merged.get(en);
  if (!byOwn) merged.set(en, (byOwn = new WeakMap()));
  let all = byOwn.get(own);
  if (!all) byOwn.set(own, (all = Object.keys(en).every((k) => Object.hasOwn(own, k)) ? own : { ...en, ...own }));
  return all;
}
