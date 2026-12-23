// HyperLevel texts for translators. Run from the repository root (needs node_modules for esbuild).
//   node i18n-work/kit.mjs extract           -> i18n-work/pkg/*.txt (id|German => English) and order.json
//   node i18n-work/kit.mjs check <lang>      -> what is missing or broken in i18n-work/<lang>/tsv/*.tsv
//   node i18n-work/kit.mjs build <lang>      -> i18n-work/<lang>/texts.json (German text -> translation)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync } from 'node:fs';
const root = process.cwd() + '/', W = root + 'i18n-work/', [cmd, lang] = process.argv.slice(2);
const read = (f) => readFileSync(f, 'utf8');
const load = async (f) => {
  const { build } = createRequire(process.env.ESBUILD_FROM ?? root + 'package.json')('esbuild');
  const r = await build({ entryPoints: [root + f], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' });
  return import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
};
const ts = (d) => readdirSync(root + d).filter((f) => f.endsWith('.ts')).sort();

async function extract() {
  const S = []; // [prefix, section, namespace, entries]
  for (const f of ts('web/src/i18n/en')) S.push(['a', 'app', f.slice(0, -3), Object.entries((await load('web/src/i18n/en/' + f)).default)]);
  S.push(['s', 'server', 'errors', Object.entries((await load('server/i18n/errors-en.ts')).ERRORS_EN)]);
  S.push(['s', 'server', 'wfcatalog', Object.entries((await load('server/i18n/workflow-catalog-en.ts')).WORKFLOW_CATALOG_EN)]);
  for (const f of ts('server/i18n/data')) {
    const m = await load('server/i18n/data/' + f);
    // the generated "Account SID, Auth Token" lists of integrations.ts are built in code, not translated
    const tw = new Set(f === 'integrations.ts' ? [...read(root + 'server/i18n/data/' + f).matchAll(/^\s*\['([^'\n]*(?:\\'[^'\n]*)*)',\s*'/gm)].map((x) => x[1].replace(/\\'/g, "'")) : []);
    for (const [name, v] of Object.entries(m)) if (v && typeof v === 'object' && v.en && v.es) S.push(['d', 'data', `${f}:${name}`, Object.entries(v.en).filter(([k]) => { const p = k.split(', '); return !(p.length > 1 && p.every((x) => tw.has(x))); })]);
  }
  const hbEn = (await load('web/src/tour/handbook.en.ts')).HANDBOOK_EN, hbEs = (await load('web/src/tour/handbook.es.ts')).HANDBOOK_ES;
  S.push(['h', 'handbook', 'handbook', Object.keys(hbEs).map((k) => [k, hbEn[k] ?? k])]);
  rmSync(W + 'pkg', { recursive: true, force: true }); mkdirSync(W + 'pkg', { recursive: true });
  const esc = (s) => s.replace(/\n/g, '\\n'), order = [], count = {}, num = {}; let files = 0;
  for (const [p, sec, ns, ents] of S) {
    let buf = [], size = 0;
    const flush = () => { if (!buf.length) return; num[sec] = (num[sec] ?? 0) + 1; files++; writeFileSync(`${W}pkg/${sec}-${String(num[sec]).padStart(3, '0')}.${ns.replace(/[^\w]+/g, '_')}.txt`, `## ${sec} / ${ns}\n${buf.join('\n')}\n`); buf = []; size = 0; };
    for (const [k, en] of ents) {
      const id = p + (count[p] = (count[p] ?? 0) + 1), plural = typeof en !== 'string';
      const copy = !plural && !/\p{L}{2}/u.test(k.replace(/\{[^}]*\}/g, ''));
      order.push({ id, sec, ns, k, ...(plural ? { plural } : {}), ...(copy ? { copy } : {}) });
      if (copy) continue;
      const line = plural ? `${id}|[plural] ${esc(k)} => ${Object.entries(en).map(([f, x]) => `${f}: ${esc(x)}`).join(' / ')}` : `${id}|${esc(k)} => ${esc(en)}`;
      buf.push(line); size += Buffer.byteLength(line); if (size > 24000) flush();
    }
    flush();
  }
  writeFileSync(W + 'pkg/order.json', JSON.stringify(order));
  console.log({ entries: order.length, packages: files, ...count });
}

const forms = (l) => (l === 'ar' ? ['zero', 'one', 'two', 'few', 'many', 'other'] : new Intl.PluralRules(l).resolvedOptions().pluralCategories.includes('one') ? ['one', 'other'] : ['other']);
function translations() {
  const T = new Map();
  for (const f of readdirSync(`${W}${lang}/tsv`).filter((x) => x.endsWith('.tsv')).sort()) for (const line of read(`${W}${lang}/tsv/${f}`).split(/\r?\n/)) {
    if (!line.trim()) continue; const i = line.indexOf('\t');
    if (i < 0) { console.log('NO TAB', f, line.slice(0, 70)); continue; }
    T.set(line.slice(0, i).trim(), line.slice(i + 1).replace(/\\n/g, '\n'));
  }
  return T;
}
const marks = (s) => [...(s.match(/\{\{[^}]*\}\}|\{[^{}]*\}/g) ?? []), ...(s.match(/<\/?[a-z][a-z0-9]*(?=[\s>/])/gi) ?? []), ...(s.match(/`|https?:\/\/[^\s)"'<]+/g) ?? [])].sort().join(' ');
function check(quiet) {
  const order = JSON.parse(read(W + 'pkg/order.json')), T = translations(), miss = {}, known = new Set(); let bad = 0, same = 0;
  for (const e of order) {
    if (e.copy) continue;
    for (const id of e.plural ? forms(lang).map((f) => `${e.id}.${f}`) : [e.id]) {
      known.add(id); const t = T.get(id);
      if (t === undefined || !t.trim()) { (miss[`${e.sec} / ${e.ns}`] ??= []).push(id); continue; }
      if (!e.plural && marks(t) !== marks(e.k)) { bad++; console.log('MARKS', id, JSON.stringify(e.k.slice(0, 90)), '=>', JSON.stringify(t.slice(0, 90))); }
      if (t === e.k && /[äöüß]|\b(der|die|das|und|ist|nicht|für|mit)\b/i.test(t)) { same++; console.log('GERMAN', id, t.slice(0, 80)); }
    }
  }
  const extra = [...T.keys()].filter((x) => !known.has(x));
  if (!quiet) for (const [ns, ids] of Object.entries(miss)) console.log('MISSING', ns, ids.length, ids.slice(0, 6).join(' '));
  console.log({ expected: known.size, translated: known.size - Object.values(miss).flat().length, missing: Object.values(miss).flat().length, marks: bad, german: same, unknownIds: extra.length });
  return { order, T };
}
function build() {
  const { order, T } = check(true), out = { app: {}, server: {}, data: {}, handbook: {} };
  for (const e of order) {
    const v = e.copy ? e.k : e.plural ? Object.fromEntries(forms(lang).map((f) => [f, T.get(`${e.id}.${f}`)]).filter(([, x]) => x)) : T.get(e.id);
    if (v === undefined || (e.plural && !v.other)) continue;
    (e.sec === 'handbook' ? out.handbook : (out[e.sec][e.ns] ??= {}))[e.k] = v;
  }
  writeFileSync(`${W}${lang}/texts.json`, JSON.stringify(out, null, 1) + '\n');
  console.log(`written i18n-work/${lang}/texts.json`);
}
if (cmd === 'extract') await extract(); else if (cmd === 'check') check(); else if (cmd === 'build') build(); else console.log('extract | check <lang> | build <lang>');
