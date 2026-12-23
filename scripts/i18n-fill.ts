/**
 * npm run i18n:fill – keeps the languages with a folder of their own (server/i18n/lang.ts, all but German, English and
 * Spanish) in step with the code. Whoever adds a text writes German, English and Spanish; this script puts the English text
 * into the other languages, marked `// en`, and takes out what English no longer has. `npm run i18n:check -- --todo it`
 * lists the marked lines for whoever translates next. docs/translating.md.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ERRORS_EN } from '../server/i18n/errors-en.js';
import { PACK_LANGS } from '../server/i18n/packs.js';
import { WORKFLOW_CATALOG_EN } from '../server/i18n/workflow-catalog-en.js';

type Entry = string | Record<string, string>;
type Texts = Record<string, Entry>;

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
const value = (v: Entry) => (typeof v === 'string' ? q(v) : `{ ${Object.entries(v).map(([k, x]) => `${k}: ${q(x)}`).join(', ')} }`);
const ENTRY = /^\s+('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|[\w$]+):/;
/** The key of an entry line, or undefined. */
const keyOf = (line: string) => {
  const k = ENTRY.exec(line)?.[1];
  if (!k) return undefined;
  return /^['"]/.test(k) ? (JSON.parse(`"${k.slice(1, -1).replace(/\\'/g, "'").replace(/(\\.)|"/g, (m, esc) => esc ?? '\\"')}"`) as string) : k;
};

/** The object that starts in the line matching `open`, brought in line with `en`. Returns the new source and what changed. */
export function sync(src: string, open: RegExp, en: Texts): { src: string; added: number; removed: number } {
  const lines = src.split('\n');
  const from = lines.findIndex((l) => open.test(l));
  if (from < 0) throw new Error(`not found: ${open}`);
  const indent = /^\s*/.exec(lines[from])![0];
  const to = lines.findIndex((l, i) => i > from && l.startsWith(`${indent}}`));
  const body = lines.slice(from + 1, to);
  const own = new Set<string>();
  let removed = 0;
  const kept = body.filter((l) => {
    const k = l.startsWith(`${indent}  `) && !/^\s/.test(l.slice(indent.length + 2)) ? keyOf(l) : undefined;
    if (k === undefined) return true;
    if (Object.hasOwn(en, k)) return own.add(k), true;
    if (!/,(?:\s*\/\/ en)?$/.test(l)) throw new Error(`"${k.slice(0, 60)}" spans several lines – remove it by hand`);
    removed++;
    return false;
  });
  const missing = Object.entries(en).filter(([k]) => !own.has(k));
  const add = missing.map(([k, v]) => `${indent}  ${/^[A-Za-z_$][\w$]*$/.test(k) ? k : q(k)}: ${value(v)}, // en`);
  return { src: [...lines.slice(0, from + 1), ...kept, ...add, ...lines.slice(to)].join('\n'), added: missing.length, removed };
}

async function main() {
  const load = async (path: string) => (await import(new URL(`../${path}`, import.meta.url).href)) as Record<string, any>;
  const en = (await load('web/src/i18n/catalogs/en.ts')).default as Record<string, () => Promise<{ default: Texts }>>;
  const { HANDBOOK_EN } = await load('web/src/tour/handbook.en.ts');
  const { readdirSync } = await import('node:fs');
  const dicts: Record<string, Texts> = {};
  for (const f of readdirSync(join(ROOT, 'server/i18n/data')))
    for (const [name, d] of Object.entries(await load(`server/i18n/data/${f}`))) if (d && typeof d === 'object' && d.en && d.es) dicts[name] = d.en;
  let changed = 0;
  for (const lang of PACK_LANGS) {
    const count = { added: 0, removed: 0 };
    const edit = (file: string, steps: [RegExp, Texts][]) => {
      const path = join(ROOT, file);
      const before = readFileSync(path, 'utf8');
      let src = before;
      for (const [open, texts] of steps) {
        const r = sync(src, open, texts);
        src = r.src;
        count.added += r.added;
        count.removed += r.removed;
      }
      if (src !== before) writeFileSync(path, src);
    };
    for (const [ns, get] of Object.entries(en)) edit(`web/src/i18n/${lang}/${ns}.ts`, [[/^export default \{/, (await get()).default]]);
    edit(`web/src/tour/handbook.${lang}.ts`, [[/^export const HANDBOOK_\w+: Record<string, string> = \{/, HANDBOOK_EN]]);
    edit(`server/i18n/${lang}/errors.ts`, [[/^export const ERRORS\b/, ERRORS_EN]]);
    edit(`server/i18n/${lang}/workflow-catalog.ts`, [[/^export const WORKFLOW_CATALOG\b/, WORKFLOW_CATALOG_EN]]);
    const calc = Object.entries(dicts).filter(([n]) => n.startsWith('CALC_'));
    edit(`server/i18n/${lang}/calc.ts`, calc.map(([n, d]) => [new RegExp(`^export const ${n}\\b`), d]));
    const data = readFileSync(join(ROOT, `server/i18n/${lang}/data.ts`), 'utf8');
    const fresh = Object.keys(dicts).filter((n) => !n.startsWith('CALC_') && !new RegExp(`^  ${n}: \\{`, 'm').test(data));
    if (fresh.length) writeFileSync(join(ROOT, `server/i18n/${lang}/data.ts`), data.replace(/\n\};\s*$/, `\n${fresh.map((n) => `  ${n}: {\n  },`).join('\n')}\n};\n`));
    edit(`server/i18n/${lang}/data.ts`, Object.entries(dicts).filter(([n]) => !n.startsWith('CALC_')).map(([n, d]) => [new RegExp(`^  ${n}: \\{`), d]));
    changed += count.added + count.removed;
    console.log(`${lang}: ${count.added} in English for now, ${count.removed} removed`);
  }
  console.log(changed ? 'Translate the lines marked "// en" when you can: npm run i18n:check -- --todo <language>' : 'Every language is in step.');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
