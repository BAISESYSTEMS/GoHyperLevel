import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { BOARD_TEMPLATE_TEXTS } from '../server/i18n/data/templates-boards';

/**
 * Living Boards in the web app's language: the template gallery (starters, categories, the review of a template) and
 * the widget picker (names, descriptions, categories, rights, settings). Keys, values and what a template creates stay
 * German; other clients get German.
 */

const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
/** Texts that read the same in every language (product names, abbreviations, the example address). */
const SAME = new Set(['MRR', 'SMS', 'WhatsApp', 'Messenger', 'Instagram', 'Wiki', 'Canvas', 'https://www.youtube.com/watch?v=…']);

/** Every text of the picker a person reads: widget label, description, category, right, field labels, hints, choices. */
function pickerTexts(cat: any): string[] {
  const out = new Set<string>();
  const field = (f: any) => {
    out.add(f.label);
    if (f.hint) out.add(f.hint);
    if (f.placeholder) out.add(f.placeholder);
    for (const [, l] of f.options ?? []) out.add(l);
    for (const x of f.item ?? []) field(x);
  };
  for (const w of cat.widgets) {
    if (w.source === 'werkstatt') continue; // plugin widgets carry their author's texts
    [w.label, w.description, w.category_label, w.access_label].filter(Boolean).forEach((s: string) => out.add(s));
    w.fields.forEach(field);
  }
  for (const c of cat.categories) out.add(c.label);
  return [...out].filter((s) => !SAME.has(s));
}

/** The shape of an answer without its texts: keys, values, ids and numbers must not change with the language. */
function skeleton(cat: any) {
  return cat.widgets.map((w: any) => ({
    type: w.type,
    category: w.category,
    access: w.access,
    size: w.size,
    risk: w.risk,
    source: w.source,
    fields: JSON.stringify(w.fields, (k, v) => (k === 'label' || k === 'hint' || k === 'placeholder' ? undefined : k === 'options' ? v.map(([val]: [string]) => val) : v)),
  }));
}

describe('Living Boards gallery and widget picker in English and Spanish', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  let source: any;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
    source = (await t.api.post('/api/boards', { name: 'Mein Vertrieb', scope: 'shared' })).data;
    const r = await t.api.post(`/api/boards/${source.id}/patch`, {
      ops: [
        { op: 'add', type: 'kpi', config: { preset: 'open_pipeline_value' } },
        { op: 'add', type: 'list', config: { entity: 'deals', min_value: 5000 }, title: 'Große Deals' },
        { op: 'add', type: 'notes', config: { text: 'Intern: Kunde Müller zahlt spät' } },
        { op: 'add', type: 'actions', config: { actions: [{ label: 'Neue Aufgabe', kind: 'task' }] } },
      ],
    });
    expect(r.status, JSON.stringify(r.data)).toBe(200);
  }, 60_000);
  afterAll(() => t.close());

  it('has an English and a Spanish text for everything the widget picker shows', async () => {
    const de = (await t.api.get('/api/boards/widgets')).data;
    const all = pickerTexts(de);
    expect(all.length).toBeGreaterThan(150);
    expect(all.filter((s) => !(s in BOARD_TEMPLATE_TEXTS.en))).toEqual([]);
    expect(all.filter((s) => !(s in BOARD_TEMPLATE_TEXTS.es))).toEqual([]);
  });

  it('sends the widget picker in the language of the web app, German to everyone else', async () => {
    const de = (await t.api.get('/api/boards/widgets')).data;
    expect((await t.api.get('/api/boards/widgets', { 'x-pghl-lang': 'de' })).data).toEqual(de);
    const en = (await t.api.get('/api/boards/widgets', EN)).data;
    const es = (await t.api.get('/api/boards/widgets', ES)).data;
    const kpi = (c: any) => c.widgets.find((w: any) => w.type === 'kpi');
    expect(kpi(de)).toMatchObject({ label: 'Kennzahl', category_label: 'Zahlen & Diagramme' });
    expect(kpi(en)).toMatchObject({ label: 'Metric', category_label: 'Numbers & charts', access_label: 'Dashboard' });
    expect(kpi(es)).toMatchObject({ label: 'Métrica', category_label: 'Cifras y gráficos' });
    const preset = (c: any) => kpi(c).fields.find((f: any) => f.key === 'preset');
    expect(preset(de).options).toContainEqual(['open_pipeline_value', 'Offener Pipeline-Wert']);
    expect(preset(en).options).toContainEqual(['open_pipeline_value', 'Open pipeline value']);
    expect(preset(es).options).toContainEqual(['open_pipeline_value', 'Valor abierto del pipeline']);
    expect(preset(en).hint).toBe('Or choose a saved report below.');
    // the actions widget: the fields of one button are translated too, their values are not
    const actions = (c: any) => c.widgets.find((w: any) => w.type === 'actions').fields[0];
    expect(actions(es).label).toBe('Botones');
    expect(actions(es).item.find((f: any) => f.key === 'kind').options).toContainEqual(['task', 'Crear tarea']);
    expect(en.categories.map((c: any) => c.label)).toContain('Embeds & plugins');
    expect(es.categories.map((c: any) => c.key)).toEqual(de.categories.map((c: any) => c.key));
    // keys, values, defaults, sizes stay the same
    expect(skeleton(en)).toEqual(skeleton(de));
    expect(skeleton(es)).toEqual(skeleton(de));
    // search words follow the language (the picker searches label, description, category and these)
    expect(kpi(en).keywords).toContain('revenue');
    expect(kpi(es).keywords).toContain('ingresos');
    expect(kpi(de).keywords).toContain('umsatz');
  });

  it('shows the starters and categories of the gallery in the language of the web app', async () => {
    const de = (await t.api.get('/api/board-templates')).data;
    const en = (await t.api.get('/api/board-templates', EN)).data;
    const es = (await t.api.get('/api/board-templates', ES)).data;
    expect(de.starters.map((s: any) => s.name)).toEqual(['Solo-Cockpit', 'Vertrieb', 'Agentur-Übersicht', 'Service', 'Projekte']);
    expect(en.starters.map((s: any) => s.name)).toEqual(['Solo cockpit', 'Sales', 'Agency overview', 'Service', 'Projects']);
    expect(es.starters.map((s: any) => s.name)).toEqual(['Cockpit individual', 'Ventas', 'Resumen de la agencia', 'Servicio', 'Proyectos']);
    de.starters.forEach((s: any, i: number) => {
      expect(en.starters[i].description).toBe(BOARD_TEMPLATE_TEXTS.en[s.description]);
      expect(es.starters[i].description).toBe(BOARD_TEMPLATE_TEXTS.es[s.description]);
    });
    for (const l of [en, es]) {
      expect(l.starters.map((s: any) => [s.key, s.icon, s.accent, s.widgets, s.preview])).toEqual(de.starters.map((s: any) => [s.key, s.icon, s.accent, s.widgets, s.preview]));
      expect(l.categories.map((c: any) => c.key)).toEqual(de.categories.map((c: any) => c.key));
    }
    expect(en.starters[0].description).toBe('Everything for the day at a glance: metrics, your tasks, appointments, inbox and quick actions.');
    expect(es.categories.find((c: any) => c.key === 'sonstiges').label).toBe('Otros');
    expect(de.categories.find((c: any) => c.key === 'sonstiges').label).toBe('Sonstiges');
    // the search finds a starter by its German and by its shown name
    expect((await t.api.get('/api/board-templates?q=sales', EN)).data.starters.map((s: any) => s.key)).toEqual(['vertrieb']);
    expect((await t.api.get('/api/board-templates?q=vertrieb', EN)).data.starters.map((s: any) => s.key)).toEqual(['vertrieb']);
    expect((await t.api.get('/api/board-templates?q=sales')).data.starters).toEqual([]);
  });

  it('keeps the German name of a starter board created from the gallery, and a name somebody typed', async () => {
    // the web app leaves the name out when it is the shown one; the server falls back to the starter's own name
    const made = await t.api.post('/api/boards', { scope: 'personal', template: 'vertrieb' }, EN);
    expect(made.status, JSON.stringify(made.data)).toBe(200);
    expect(made.data.name).toBe('Vertrieb');
    const typed = await t.api.post('/api/boards', { name: 'My sales', scope: 'personal', template: 'vertrieb' }, ES);
    expect(typed.data.name).toBe('My sales');
  });

  it('translates the review of a template and the category of own templates, but not their names, keys or widget titles', async () => {
    const check = (await t.api.get(`/api/board-templates/check?board_id=${source.id}`, EN)).data;
    const checkDe = (await t.api.get(`/api/board-templates/check?board_id=${source.id}`)).data;
    expect(checkDe.review.checks.map((c: any) => c.text).join(' ')).toContain('Notiz mit Text');
    expect(check.review.checks.map((c: any) => c.text)).toContain('1 note with text will be published too – please check that it contains no names, contact details or internal information.');
    expect(check.review.checks.map((c: any) => c.text)).toContain('Contains quick action buttons. Automations and forms of the sub-account the board is installed in have to be assigned again.');
    expect(check.review.needs.map((n: any) => n.key)).toEqual(checkDe.review.needs.map((n: any) => n.key));
    expect(check.review.needs.map((n: any) => n.label)).toContain('Reads data from “Dashboard” (only what the person may see themselves)');
    expect(check.review.needs.map((n: any) => n.label)).toContain('Has quick action buttons');
    expect(check.review.verdict).toBe(checkDe.review.verdict);

    const saved = (await t.api.post('/api/board-templates', { board_id: source.id, name: 'Vertriebs-Vorlage', description: 'Für das Team', category: 'vertrieb' }, ES)).data;
    expect(saved).toMatchObject({ name: 'Vertriebs-Vorlage', description: 'Für das Team', category: 'vertrieb', category_label: 'Ventas' });
    const detailDe = (await t.api.get(`/api/board-templates/${saved.id}`)).data;
    const detailEs = (await t.api.get(`/api/board-templates/${saved.id}`, ES)).data;
    expect(detailDe.category_label).toBe('Vertrieb');
    // a widget with its own title keeps it; one without shows the widget's name in the language
    expect(detailDe.items.map((i: any) => i.title)).toEqual(['Kennzahl', 'Große Deals', 'Notiz', 'Schnellaktionen']);
    expect(detailEs.items.map((i: any) => i.title)).toEqual(['Métrica', 'Große Deals', 'Nota', 'Acciones rápidas']);
    expect(detailEs.items.map((i: any) => i.type)).toEqual(detailDe.items.map((i: any) => i.type));
    const listed = (await t.api.get('/api/board-templates', EN)).data.mine.find((x: any) => x.id === saved.id);
    expect(listed).toMatchObject({ name: 'Vertriebs-Vorlage', category: 'vertrieb', category_label: 'Sales' });
  });
});
