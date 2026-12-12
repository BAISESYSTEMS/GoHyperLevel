import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { WORKFLOW_CATALOG_EN } from '../server/i18n/workflow-catalog-en';
import { WORKFLOW_CATALOG_ES } from '../server/i18n/workflow-catalog-es';
import { localizeCatalog } from '../server/i18n/workflow-catalog';

const TEXT_KEYS = new Set(['label', 'summary', 'doc', 'hint', 'placeholder', 'help', 'description', 'title', 'note']);

/** The texts for people in a catalogue response, by the same rules as localizeCatalog (no samples, no option values). */
function texts(v: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(v)) v.forEach((x) => texts(x, out));
  else if (v && typeof v === 'object') {
    for (const [k, x] of Object.entries(v)) {
      if (k === 'sample') continue;
      if (typeof x === 'string' && TEXT_KEYS.has(k)) {
        if (/[a-zA-ZäöüÄÖÜß]{2}/.test(x)) out.add(x);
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
    expect(localizeCatalog(entry, null)).toBe(entry);
  });
});
