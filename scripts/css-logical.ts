/**
 * Right-to-left languages (Arabic): the style sheets of the web app are written with left and right; the build turns them
 * into their logical counterparts (`margin-left` → `margin-inline-start`, `text-align: left` → `start`, `left` →
 * `inset-inline-start`). For left-to-right languages that is exactly the same result; under `dir="rtl"` (set by
 * web/src/i18n/index.ts) the browser mirrors the whole page. So nobody has to think about it when writing CSS – and a
 * style sheet that must not be mirrored says so:
 *
 *   .hd-viz-tip { direction-lock: ltr; … }      keeps the declarations of this rule as written (the line itself is dropped)
 *
 * A text that is cut off (`text-overflow: ellipsis`) keeps its beginning whatever it is written in: "HyperLevel De…" and not
 * "…evel Demo" (one more rule for `dir="rtl"` after each of these rules).
 *
 * Sideways moves (`translateX(-50%)`) and the sideways offset of shadows are multiplied with `--dir`, which is -1 under `dir="rtl"` (web/src/rtl.css) and 1
 * otherwise. Things the app positions itself in pixels (inline `left`) stay physical on purpose. docs/translating.md.
 */

/** The parts of a PostCSS rule and declaration this file uses (PostCSS comes with Vite; no import, so no dependency of our own). */
interface Rule {
  selectors?: string[];
  cloneAfter(over: { selectors: string[] }): Rule;
  removeAll(): void;
  append(...nodes: { prop: string; value: string }[]): void;
}
interface Decl {
  prop: string;
  value: string;
  important?: boolean;
  parent?: Rule;
  cloneBefore(over: { prop: string; value: string }): unknown;
  remove(): void;
}

const PROPS: Record<string, string> = {
  left: 'inset-inline-start',
  right: 'inset-inline-end',
  'margin-left': 'margin-inline-start',
  'margin-right': 'margin-inline-end',
  'padding-left': 'padding-inline-start',
  'padding-right': 'padding-inline-end',
  'scroll-margin-left': 'scroll-margin-inline-start',
  'scroll-margin-right': 'scroll-margin-inline-end',
  'scroll-padding-left': 'scroll-padding-inline-start',
  'scroll-padding-right': 'scroll-padding-inline-end',
  'border-top-left-radius': 'border-start-start-radius',
  'border-top-right-radius': 'border-start-end-radius',
  'border-bottom-left-radius': 'border-end-start-radius',
  'border-bottom-right-radius': 'border-end-end-radius',
};
for (const part of ['', '-width', '-style', '-color']) {
  PROPS[`border-left${part}`] = `border-inline-start${part}`;
  PROPS[`border-right${part}`] = `border-inline-end${part}`;
}

/** `1px calc(2px + 3px) 0 4px` → its parts; parentheses stay together. */
export function parts(value: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let word = '';
  for (const c of value.trim()) {
    if (c === '(') depth++;
    if (c === ')') depth--;
    if (!depth && /\s/.test(c)) {
      if (word) out.push(word);
      word = '';
    } else word += c;
  }
  if (word) out.push(word);
  return out;
}

/** The first argument of translate()/translateX()/translate3d() times `--dir`. */
function mirrorTransform(value: string): string {
  return value.replace(/\b(translate(?:X|3d)?)\(((?:[^()]|\([^()]*\))*)\)/g, (all, fn: string, args: string) => {
    // split at the commas outside of parentheses
    const list = args.split(/,(?![^(]*\))/);
    const x = list[0].trim();
    if (/^[-+]?0(?:px|%)?$/.test(x) || x.includes('--dir')) return all;
    list[0] = x.startsWith('calc(') ? `calc(${x.slice(4)} * var(--dir, 1))` : `calc(${x} * var(--dir, 1))`;
    return `${fn}(${list.join(',')})`;
  });
}

/** The sideways offset of each shadow times `--dir` (`inset 3px 0 0 var(--brand)` is the marker of the open menu entry). */
function mirrorShadow(value: string): string {
  return value
    .split(/,(?![^(]*\))/)
    .map((layer) => {
      const x = parts(layer).find((t) => /^-?[\d.]+(?:px|em|rem)?$/.test(t));
      return !x || Number.parseFloat(x) === 0 ? layer : layer.replace(x, `calc(${x} * var(--dir, 1))`);
    })
    .join(',');
}

/** What a declaration becomes; `undefined` when it stays as it is. Exported for the test. */
export function logical(prop: string, value: string): [prop: string, value: string][] | undefined {
  const p = PROPS[prop];
  if (p) return [[p, value]];
  if (prop === 'text-align' && /^(left|right)$/.test(value.trim())) return [[prop, value.trim() === 'left' ? 'start' : 'end']];
  if (prop === 'margin' || prop === 'padding' || prop === 'inset') {
    const v = parts(value);
    if (v.length !== 4 || v[1] === v[3]) return undefined;
    const pair = (a: string, b: string) => (a === b ? a : `${a} ${b}`);
    return [
      [`${prop}-block`, pair(v[0], v[2])],
      [`${prop}-inline`, pair(v[3], v[1])],
    ];
  }
  if (prop === 'border-radius' && !value.includes('/')) {
    const v = parts(value);
    if (v.length < 2) return undefined;
    const [tl, tr, br = tl, bl = tr] = v;
    if (tl === tr && bl === br) return undefined;
    return [
      ['border-start-start-radius', tl],
      ['border-start-end-radius', tr],
      ['border-end-end-radius', br],
      ['border-end-start-radius', bl],
    ];
  }
  if (prop === 'transform') {
    const t = mirrorTransform(value);
    return t === value ? undefined : [[prop, t]];
  }
  if (prop === 'box-shadow') {
    const t = mirrorShadow(value);
    return t === value ? undefined : [[prop, t]];
  }
  return undefined;
}

const LOCK = 'direction-lock';

/** The PostCSS plugin (vite.config.ts → css.postcss). */
export function logicalCss() {
  return {
    postcssPlugin: 'hyperlevel-logical',
    OnceExit(root: { walkDecls(cb: (d: Decl) => void): void }) {
      const locked = new Set<unknown>();
      const cut = new Set<Rule>();
      root.walkDecls((d) => {
        if (d.prop === LOCK) locked.add(d.parent);
      });
      root.walkDecls((d) => {
        if (d.prop === LOCK) return d.remove();
        if (locked.has(d.parent)) return;
        if (d.prop === 'text-overflow' && d.value === 'ellipsis' && d.parent?.selectors) cut.add(d.parent);
        const out = logical(d.prop, d.value);
        if (!out) return;
        for (const [prop, value] of out) d.cloneBefore({ prop, value });
        d.remove();
      });
      for (const rule of cut) {
        const rtl = rule.cloneAfter({ selectors: rule.selectors!.map((s) => `[dir='rtl'] ${s}`) });
        rtl.removeAll();
        rtl.append({ prop: 'unicode-bidi', value: 'plaintext' }, { prop: 'text-align', value: '-webkit-match-parent' });
      }
    },
  };
}
