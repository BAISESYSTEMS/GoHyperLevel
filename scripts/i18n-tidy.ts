/**
 * npm run i18n:tidy – takes the texts English does not have any more out of every other language with a folder of its own.
 * Whoever changes a text writes German and English; nothing has to be put into the other languages: what they do not have
 * shows in English. Then it notes the texts whose English changed, for the languages that translated the former wording;
 * `-- --keep it` says that Italian's translations of those still fit. `npm run i18n:check` counts these gaps, `-- --todo it` lists them. docs/translating.md.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACK_LANGS } from '../server/i18n/packs.js';
import { CATALOG, HANDBOOK, constant, dropStale, type Texts } from './i18n-english.js';
import { UI_LANGS } from '../server/i18n/lang.js';
import { CHANGED, SOURCES, areas, changedBefore, changedTexts, englishTexts, known, print, textsOf, type AllTexts } from './i18n-gaps.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const en = await englishTexts();
for (const lang of PACK_LANGS) {
  let removed = 0;
  const edit = (file: string, steps: [RegExp, Texts][]) => {
    const path = join(ROOT, file);
    if (!existsSync(path)) return;
    const before = readFileSync(path, 'utf8');
    let src = before;
    for (const [open, texts] of steps) {
      if (!src.split('\n').some((l) => open.test(l))) continue;
      const r = dropStale(src, open, texts);
      src = r.src;
      removed += r.removed;
    }
    if (src !== before) writeFileSync(path, src);
  };
  for (const [ns, texts] of Object.entries(en.app)) edit(`web/src/i18n/${lang}/${ns}.ts`, [[CATALOG, texts]]);
  edit(`web/src/tour/handbook.${lang}.ts`, [[HANDBOOK, en.handbook]]);
  edit(`server/i18n/${lang}/errors.ts`, [[constant('ERRORS'), en.errors]]);
  edit(`server/i18n/${lang}/workflow-catalog.ts`, [[constant('WORKFLOW_CATALOG'), en.catalog]]);
  const dicts = Object.entries(en.data);
  edit(`server/i18n/${lang}/calc.ts`, dicts.filter(([n]) => n.startsWith('CALC_')).map(([n, d]) => [constant(n), d]));
  edit(`server/i18n/${lang}/data.ts`, dicts.filter(([n]) => !n.startsWith('CALC_')).map(([n, d]) => [new RegExp(`^  ${n}: \\{`), d]));
  console.log(`${lang}: ${removed} removed`);
}

// what changed in English since the translations were made
const keep = process.argv[process.argv.indexOf('--keep') + 1];
const own: Record<string, AllTexts> = {};
for (const l of UI_LANGS) if (l !== 'de' && l !== 'en') own[l] = await textsOf(l);
const pairs = new Set(areas(en).flatMap(([, t]) => Object.entries(t).map(([de, e]) => print(de, typeof e === 'string' ? e : JSON.stringify(e)))));
const before = known();
// the first run only takes the inventory
const changed = before.size ? changedTexts(en, own, before, changedBefore()) : [];
if (process.argv.includes('--keep')) for (const c of changed) delete c.open[keep];
const open = changed.filter((c) => Object.keys(c.open).length);
writeFileSync(SOURCES, `${[...pairs].sort().join('\n')}\n`);
writeFileSync(CHANGED, `${JSON.stringify(open, null, 1)}\n`);
console.log(`${open.length} texts changed in English and wait for new translations`);
