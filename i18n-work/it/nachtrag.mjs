// kit.mjs build copies very short texts ("z. B. 3", "(7 T.)") into texts.json untranslated.
// This step fills them in. Run it after every build, from the repository root:
//   node i18n-work/kit.mjs build it && node i18n-work/it/nachtrag.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const FILE = 'i18n-work/it/texts.json', all = JSON.parse(readFileSync(FILE, 'utf8'));
const FIXED = {
  '&': 'e', '(7 T.)': '(7 g)', '{n} T.': '{n} g', 'Ø {label}': '{label} (media)',
  '{\n  "title": "Neuer Lead: {{contact.name}}"\n}': '{\n  "title": "Nuovo lead: {{contact.name}}"\n}',
};
let n = 0;
const fill = (texts) => {
  for (const [de, v] of Object.entries(texts)) {
    if (v !== de) continue; // only texts that were copied
    const it = FIXED[de] ?? de.replace(/^z\. B\./, 'ad es.').replace(/„([^“]*)“/g, '“$1”');
    if (it !== v) { texts[de] = it; n++; }
  }
};
fill(all.handbook);
for (const section of [all.app, all.server, all.data]) for (const texts of Object.values(section)) fill(texts);
writeFileSync(FILE, JSON.stringify(all, null, 1) + '\n');
console.log(`${n} copied texts filled in`);
