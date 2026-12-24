import { readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformWithEsbuild, type Plugin } from 'vite';

/**
 * Texts a language does not have yet show in English. The build puts them into the language's own files (the catalogs, the
 * tours, the calculator), so nobody downloads a second catalog; the files in the repository stay as the translators left
 * them. `npm run i18n:check` lists the gaps. The server does the same at run time (server/i18n/fallback.ts).
 */
export type Entry = string | Record<string, string | boolean>;
export type Texts = Record<string, Entry>;

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n').replace(/\r/g, '\\r')}'`;
/** Plural forms in English carry `en: true`: they follow the English plural rule (web/src/i18n/index.ts). */
const value = (v: Entry) => (typeof v === 'string' ? q(v) : `{ en: true, ${Object.entries(v).map(([k, x]) => `${k}: ${q(String(x))}`).join(', ')} }`);
/** The key of an entry: in quotes, or bare as any name JavaScript allows (`Kanäle:`, not only `\w`). */
const ENTRY = /^\s+('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|[\p{L}\p{M}\p{N}_$]+):/u;
/** The key of an entry line, or undefined. */
const keyOf = (line: string) => {
  const k = ENTRY.exec(line)?.[1];
  if (!k) return undefined;
  return /^['"]/.test(k) ? (JSON.parse(`"${k.slice(1, -1).replace(/\\'/g, "'").replace(/(\\.)|"/g, (m, esc) => esc ?? '\\"')}"`) as string) : k;
};

/** The object that starts in the line matching `open`: its lines and the keys of its entries. */
function block(src: string, open: RegExp) {
  const lines = src.split(/\r?\n/);
  const from = lines.findIndex((l) => open.test(l));
  if (from < 0) throw new Error(`not found: ${open}`);
  const indent = /^\s*/.exec(lines[from])![0];
  const to = lines.findIndex((l, i) => i > from && l.startsWith(`${indent}}`));
  const keyAt = (l: string) => (l.startsWith(`${indent}  `) && !/^\s/.test(l.slice(indent.length + 2)) ? keyOf(l) : undefined);
  return { lines, from, to, indent, keyAt };
}
const keysOf = (src: string, open: RegExp) => {
  const b = block(src, open);
  return new Set(b.lines.slice(b.from + 1, b.to).map(b.keyAt).filter((k) => k !== undefined));
};

/** Puts the entries of `en` the object does not have behind its own; keys in `skip` are translated elsewhere (core). */
export function fillGaps(src: string, open: RegExp, en: Texts, skip: ReadonlySet<string> = new Set()): string {
  const own = keysOf(src, open);
  const add = Object.entries(en).filter(([k]) => !own.has(k) && !skip.has(k));
  if (!add.length) return src;
  const { lines, to, indent } = block(src, open);
  if (to > 0 && !/[,{]\s*(\/\/.*)?$/.test(lines[to - 1])) lines[to - 1] += ',';
  return [...lines.slice(0, to), ...add.map(([k, v]) => `${indent}  ${q(k)}: ${value(v)},`), ...lines.slice(to)].join('\n');
}

/** Takes out the entries English does not have any more. */
export function dropStale(src: string, open: RegExp, en: Texts): { src: string; removed: number } {
  const { lines, from, to, keyAt } = block(src, open);
  const kept = lines.filter((l, i) => {
    const k = i > from && i < to ? keyAt(l) : undefined;
    if (k === undefined || Object.hasOwn(en, k)) return true;
    if (!/,(?:\s*\/\/.*)?$/.test(l)) throw new Error(`"${k.slice(0, 60)}" spans several lines – remove it by hand`);
    return false;
  });
  return { src: kept.join('\n'), removed: lines.length - kept.length };
}

export const CATALOG = /^export default \{/;
export const HANDBOOK = /^export const HANDBOOK_\w+: Record<string, string> = \{/;
export const constant = (name: string) => new RegExp(`^export const ${name}\\b`);
const CALC = ['CALC_TEXTS', 'CALC_PRESET_TEXTS'];

/** The exports of a file that only holds texts. */
async function texts(file: string): Promise<Record<string, any>> {
  const { code } = await transformWithEsbuild(readFileSync(file, 'utf8'), file, { format: 'esm', sourcemap: false });
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}

export function englishGaps(root = ROOT): Plugin {
  const loaded = new Map<string, Promise<Record<string, any>>>();
  const english = (file: string) => loaded.get(file) ?? loaded.set(file, texts(join(root, file))).get(file)!;
  return {
    name: 'i18n-english-gaps',
    enforce: 'pre',
    async transform(code, id) {
      const p = id.replace(/\\/g, '/').split('?')[0];
      const catalog = /\/web\/src\/i18n\/([\w-]+)\/([\w-]+)\.ts$/.exec(p);
      if (catalog && catalog[1] !== 'en' && catalog[1] !== 'catalogs' && CATALOG.test(code.slice(code.indexOf('export default')))) {
        const [, , ns] = catalog;
        const en = await english(`web/src/i18n/en/${ns}.ts`).catch(() => undefined);
        if (!en) return null;
        const core = ns === 'core' ? undefined : keysOf(readFileSync(join(dirname(p), 'core.ts'), 'utf8'), CATALOG);
        return { code: fillGaps(code, CATALOG, en.default, core), map: null };
      }
      if (/\/web\/src\/tour\/handbook\.(?!en\.)[\w-]+\.ts$/.test(p)) return { code: fillGaps(code, HANDBOOK, (await english('web/src/tour/handbook.en.ts')).HANDBOOK_EN), map: null };
      if (/\/server\/i18n\/[\w-]+\/calc\.ts$/.test(p) && basename(dirname(p)) !== 'data') {
        const en = await english('server/i18n/data/calc.ts');
        return { code: CALC.reduce((src, name) => fillGaps(src, constant(name), en[name].en), code), map: null };
      }
      return null;
    },
  };
}
