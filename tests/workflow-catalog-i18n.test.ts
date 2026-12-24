import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { WORKFLOW_CATALOG_EN } from '../server/i18n/workflow-catalog-en';
import { WORKFLOW_CATALOG_ES } from '../server/i18n/workflow-catalog-es';
import { WORKFLOW_OPTION_TEXTS } from '../server/i18n/data/workflow-options';
import { localizeCatalog } from '../server/i18n/workflow-catalog';

const TEXT_KEYS = new Set(['label', 'summary', 'doc', 'hint', 'placeholder', 'help', 'description', 'title', 'note']);

const WORD = /[a-zA-ZäöüÄÖÜß]{2}/;
/** Words of a text that only German has: umlauts, and the words the option labels, hints and signatures used before. */
const GERMAN = /[äöüÄÖÜß]|\b(und|oder|von|zu|mit|nicht|keine?|jede[rs]?|alle|liste|wert|zahl|datum|muster|ersatz|bis|trenner|Einstellungen|Stunden|Tage|Wochen|Monate|Jahre|Werktage)\b/;

/** The labels of the select options and the other small texts of the forms (data/workflow-options.ts), without option values. */
function optionTexts(v: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(v)) v.forEach((x) => optionTexts(x, out));
  else if (v && typeof v === 'object') {
    for (const [k, x] of Object.entries(v)) {
      if (k === 'sample') continue;
      if (k === 'options' && Array.isArray(x)) x.forEach((o) => out.add(o[1]));
      else if (typeof x === 'string' && ['needs', 'addLabel', 'app', 'sig'].includes(k)) out.add(x);
      else optionTexts(x, out);
    }
  }
  return out;
}

/** The texts for people in a catalogue response, by the same rules as localizeCatalog (no samples, no option values). */
function texts(v: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(v)) v.forEach((x) => texts(x, out));
  else if (v && typeof v === 'object') {
    for (const [k, x] of Object.entries(v)) {
      if (k === 'sample') continue;
      if (typeof x === 'string' && TEXT_KEYS.has(k)) {
        if (WORD.test(x)) out.add(x);
      } else texts(x, out);
    }
  }
  return out;
}

describe('workflow catalogue in English and Spanish', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  let german: any;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
    german = (await t.api.get('/api/workflow-catalog')).data;
  });
  afterAll(() => t.close());

  it('has a translation for every text of the catalogue', () => {
    const all = [...texts(german)];
    expect(all.length).toBeGreaterThan(500);
    expect(all.filter((s) => !(s in WORKFLOW_CATALOG_EN))).toEqual([]);
    expect(all.filter((s) => !(s in WORKFLOW_CATALOG_ES))).toEqual([]);
  });

  it('has a translation for every option label, "add" button, prerequisite and function signature', () => {
    const all = [...optionTexts(german)];
    expect(all.length).toBeGreaterThan(350);
    // The rest: names of apps and signatures without a word to translate, such as now() or max(a, b, …).
    const known = (s: string, lang: 'en' | 'es') => s in WORKFLOW_OPTION_TEXTS[lang] || s in (lang === 'en' ? WORKFLOW_CATALOG_EN : WORKFLOW_CATALOG_ES);
    const apps = new Set(german.actions.map((a: any) => a.app));
    const rest = (lang: 'en' | 'es') => all.filter((s) => !known(s, lang) && !apps.has(s) && !/^\w+\((a, b, …)?\)$/.test(s));
    expect(rest('en')).toEqual([]);
    expect(rest('es')).toEqual([]);
  });

  it('translates the labels of the select options and never their values', async () => {
    const en = (await t.api.get('/api/workflow-catalog', { 'x-pghl-lang': 'en' })).data;
    const es = (await t.api.get('/api/workflow-catalog', { 'x-pghl-lang': 'es' })).data;
    const field = (cat: any, type: string, key: string) => [...cat.actions, ...cat.triggers].find((a: any) => a.type === type).fields.find((f: any) => f.key === key);
    const values = (cat: any) => [...cat.actions, ...cat.triggers].flatMap((a: any) => a.fields.flatMap((f: any) => [f, ...(f.rows ?? [])]).filter((f: any) => f.options).map((f: any) => [a.type, f.key, f.options.map((o: any) => o[0])]));
    expect(values(en)).toEqual(values(german));
    expect(values(es)).toEqual(values(german));
    expect(field(german, 'social_draft', 'mode').options).toEqual([['text', 'Selbst schreiben'], ['ai', 'KI schreibt']]);
    expect(field(en, 'social_draft', 'mode').options).toEqual([['text', 'Write it yourself'], ['ai', 'AI writes']]);
    expect(field(es, 'social_draft', 'mode').options).toEqual([['text', 'Escribirlo yo'], ['ai', 'La IA escribe']]);
    expect(field(en, 'ai_summarize', 'style').options).toContainEqual(['bullets', 'Bullet points']);
    expect(field(es, 'wait_date', 'unit').options).toContainEqual(['business_days', 'Días laborables']);
    // „Tag“ is a day in „Datum / Uhrzeit“, but a label where it names a field.
    expect(field(en, 'format_date', 'unit_b').options).toContainEqual(['day', 'Day']);
    expect(field(es, 'format_date', 'unit_b').options).toContainEqual(['day', 'Día']);
    const mergeTag = (cat: any) => cat.actions.find((a: any) => a.type === 'mailchimp_add_member').fields.find((f: any) => f.rows).rows[0].label;
    expect([mergeTag(german), mergeTag(es)]).toEqual(['Tag', 'Etiqueta']);
    for (const cat of [en, es]) expect([...optionTexts(cat)].filter((s) => GERMAN.test(s))).toEqual([]);
  });

  it('shows the options in the other languages too: translated, else in English, never in German', async () => {
    const ja = (await t.api.get('/api/workflow-catalog', { 'x-pghl-lang': 'ja' })).data;
    expect(optionTexts(german)).toContain('Dringend');
    expect(optionTexts(ja)).toContain('緊急');
    expect([...optionTexts(ja)].filter((s) => GERMAN.test(s))).toEqual([]);
  });

  it('sends the texts in the language of the web app and German to everyone else', async () => {
    const en = (await t.api.get('/api/workflow-catalog', { 'x-pghl-lang': 'en' })).data;
    const es = (await t.api.get('/api/workflow-catalog', { 'x-pghl-lang': 'es' })).data;
    const de = (await t.api.get('/api/workflow-catalog', { 'x-pghl-lang': 'de' })).data;
    expect(de).toEqual(german);
    // Same shape and keys: only the texts differ.
    expect(en.actions.map((a: any) => a.type)).toEqual(german.actions.map((a: any) => a.type));
    expect(es.triggers.map((a: any) => a.type)).toEqual(german.triggers.map((a: any) => a.type));
    const first = german.actions[0];
    expect(en.actions[0].label).toBe(WORKFLOW_CATALOG_EN[first.label]);
    expect(es.actions[0].label).toBe(WORKFLOW_CATALOG_ES[first.label]);
    expect(en.categories.map((c: any) => c.label)).toEqual(german.categories.map((c: any) => WORKFLOW_CATALOG_EN[c.label]));
    // Example payloads stay as the workflow engine produces them.
    expect(en.triggers.map((x: any) => x.sample)).toEqual(german.triggers.map((x: any) => x.sample));
  });

  it('finds a step by its translated name', async () => {
    const action = german.actions.find((a: any) => WORKFLOW_CATALOG_EN[a.label] && WORKFLOW_CATALOG_EN[a.label].toLowerCase() !== a.label.toLowerCase());
    const q = WORKFLOW_CATALOG_EN[action.label];
    const hit = (await t.api.get(`/api/workflow-catalog?kind=actions&q=${encodeURIComponent(q)}`, { 'x-pghl-lang': 'en' })).data;
    expect(hit.actions.map((a: any) => a.type)).toContain(action.type);
  });

  it('leaves option values, keys and unknown texts alone', () => {
    const entry = { type: 'x', label: 'Kein bekannter Text', fields: [{ key: 'mode', label: 'Kein bekannter Text', options: ['a', 'b'] }], sample: { label: 'Kein bekannter Text' } };
    expect(localizeCatalog(entry, 'en')).toEqual(entry);
    const pairs = { type: 'x', options: [['Werktage', 'Werktage'], ['x', 'Kein bekannter Text']] };
    expect(localizeCatalog(pairs, 'en')).toEqual({ type: 'x', options: [['Werktage', 'Business days'], ['x', 'Kein bekannter Text']] });
    expect(localizeCatalog(entry, null)).toBe(entry);
  });
});
