import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { PM_TEMPLATE_TEXTS } from '../server/i18n/data/templates-pm';
import { WIKI_TEMPLATE_TEXTS } from '../server/i18n/data/templates-wiki';
import { FORM_TEMPLATE_TEXTS } from '../server/i18n/data/templates-forms';
import { AGENT_TEMPLATE_TEXTS } from '../server/i18n/data/templates-agents';
import { BUILTIN_TEMPLATES } from '../server/services/pm-templates';
import { TEMPLATES as REPORT_TEMPLATES } from '../server/services/report-templates';
import { BUILTIN_SOURCES } from '../server/services/report-sources';
import EN_PM from '../web/src/i18n/en/pm';
import ES_PM from '../web/src/i18n/es/pm';
import EN_REPORTS from '../web/src/i18n/en/reports';
import ES_REPORTS from '../web/src/i18n/es/reports';

const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };

describe('template galleries of projects, wiki, forms and agents in English and Spanish', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
  });
  afterAll(() => t.close());

  /** German without the header (and for 'de'), the same ids/keys in every language. */
  async function three(path: string) {
    const de = (await t.api.get(path)).data;
    expect((await t.api.get(path, { 'x-pghl-lang': 'de' })).data).toEqual(de);
    return { de, en: (await t.api.get(path, EN)).data, es: (await t.api.get(path, ES)).data };
  }

  it('wiki: names and descriptions translated, the page title the template creates stays German', async () => {
    const { de, en, es } = await three('/api/wiki/templates');
    expect(de.find((x: any) => x.key === 'meeting').name).toBe('Meeting-Notizen');
    expect(en.map((x: any) => x.key)).toEqual(de.map((x: any) => x.key));
    expect(en.find((x: any) => x.key === 'meeting').name).toBe('Meeting notes');
    expect(es.find((x: any) => x.key === 'blank').name).toBe('Página en blanco');
    expect(en.map((x: any) => x.title)).toEqual(de.map((x: any) => x.title));
    for (const x of de) {
      expect(WIKI_TEMPLATE_TEXTS.en[x.name], x.name).toBeTruthy();
      expect(WIKI_TEMPLATE_TEXTS.en[x.description], x.description).toBeTruthy();
    }
  });

  it('forms: names and descriptions translated, categories and features stay the keys the web translates', async () => {
    const { de, en, es } = await three('/api/forms/templates');
    expect(en.categories).toEqual(de.categories);
    expect(en.templates.map((x: any) => [x.id, x.category, x.features])).toEqual(de.templates.map((x: any) => [x.id, x.category, x.features]));
    expect(en.templates.find((x: any) => x.id === 'kontakt').name).toBe('Contact form');
    expect(es.templates.find((x: any) => x.id === 'kontakt').name).toBe('Formulario de contacto');
    for (const x of de.templates) {
      expect(FORM_TEMPLATE_TEXTS.en[x.name], x.name).toBeTruthy();
      expect(FORM_TEMPLATE_TEXTS.en[x.description], x.description).toBeTruthy();
    }
    const detail = (await t.api.get('/api/forms/templates/kontakt', ES)).data;
    expect(detail.name).toBe('Formulario de contacto');
    expect(detail.fields).toEqual((await t.api.get('/api/forms/templates/kontakt')).data.fields);
    // A form made from a template in English keeps the German name (it is the sub-account's own data).
    const made = (await t.api.post('/api/forms/templates/kontakt/use', {}, EN)).data;
    expect(made.name).toBe('Kontaktformular');
  });

  it('agents: name, description and suggestion translated, instructions and starters stay German', async () => {
    const { de, en, es } = await three('/api/agents/templates');
    expect(en.map((x: any) => x.key)).toEqual(de.map((x: any) => x.key));
    expect(en.find((x: any) => x.key === 'sales').name).toBe('Sales assistant');
    expect(es.find((x: any) => x.key === 'support').name).toBe('Agente de soporte');
    expect(en.map((x: any) => [x.instructions, x.starters, x.tools, x.mode])).toEqual(de.map((x: any) => [x.instructions, x.starters, x.tools, x.mode]));
    for (const x of de) for (const s of [x.name, x.description, x.suggestion].filter(Boolean)) expect(AGENT_TEMPLATE_TEXTS.es[s], s).toBeTruthy();
    const made = (await t.api.post('/api/agents', { template: 'sales' }, EN)).data;
    expect(made.name).toBe('Vertriebs-Assistent');
  });

  it('projects: built-in descriptions translated, names stay German for the web to show through its catalog', async () => {
    const { de, en, es } = await three('/api/pm/templates');
    const builtin = (x: any) => x.projects.filter((p: any) => p.builtin);
    expect(builtin(en).map((p: any) => [p.id, p.name])).toEqual(builtin(de).map((p: any) => [p.id, p.name]));
    expect(builtin(en).find((p: any) => p.id === 'website-projekt').description).toBe(PM_TEMPLATE_TEXTS.en[BUILTIN_TEMPLATES.find((b) => b.key === 'website-projekt')!.description]);
    expect(builtin(es)[0].description).not.toBe(builtin(de)[0].description);
    for (const b of BUILTIN_TEMPLATES) {
      expect(PM_TEMPLATE_TEXTS.es[b.description], b.description).toBeTruthy();
      expect((EN_PM as Record<string, unknown>)[b.name], b.name).toBeTruthy();
      expect((ES_PM as Record<string, unknown>)[b.name], b.name).toBeTruthy();
    }
  });
});

describe('report templates and report builder labels (translated by the web, catalog reports)', () => {
  const SAME = new Set(['MRR', 'ARR', 'SMS']);
  const missing = (keys: Iterable<string>) => [...keys].filter((k) => !SAME.has(k) && (!(k in EN_REPORTS) || !(k in ES_REPORTS)));

  it('has every template name, description and widget title in the catalogs', () => {
    const keys = new Set<string>();
    for (const x of REPORT_TEMPLATES) [x.name, x.description, ...x.widgets.map((w) => w.title)].forEach((k) => keys.add(k));
    expect(missing(keys)).toEqual([]);
  });

  it('has every built-in source, field, option and measure label in the catalogs', () => {
    const keys = new Set<string>();
    for (const s of BUILTIN_SOURCES) {
      [s.label, s.description, s.countLabel].forEach((k) => k && keys.add(k));
      for (const f of s.fields ?? []) [f.label, f.group, ...Object.values(f.options ?? {})].forEach((k) => k && keys.add(String(k)));
      for (const c of s.calcs ?? []) [c.label, c.description].forEach((k) => k && keys.add(k));
    }
    expect(missing(keys)).toEqual([]);
  });
});
