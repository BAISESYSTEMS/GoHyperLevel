/**
 * A browser's language tag → the language of the app that serves it: `de-AT` → `de`, `zh-TW` → `zh-Hant`, `no` → `nb`.
 * Used by the server (Accept-Language) and the web app (navigator.languages); no other imports, it is in the first download.
 */
const SAME: Record<string, string> = { no: 'nb', nn: 'nb', tl: 'fil', iw: 'he', in: 'id', mo: 'ro', sh: 'sr' };

export function langOfTag<L extends string>(tag: string, langs: readonly L[]): L | undefined {
  const parts = tag.trim().toLowerCase().split(/[-_]/);
  const base = SAME[parts[0]] ?? parts[0];
  const hant = base === 'zh' && !parts.includes('hans') && parts.some((p) => /^(hant|tw|hk|mo)$/.test(p));
  const find = (l: string) => langs.find((x) => x === l);
  return (hant ? find('zh-Hant') : undefined) ?? find(base);
}
