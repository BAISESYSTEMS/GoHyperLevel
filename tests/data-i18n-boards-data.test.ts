import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { localizeBoardData, localizeView } from '../server/services/boards-data-i18n';
import type { WidgetInst } from '../server/services/boards-model';
import type { View } from '../server/services/boards-widgets';

/**
 * Living Boards, what the widgets show, in the web app's language: messages, empty states, badges, labels, the default
 * titles, day labels and German figures are translated; names people created, tags, ids, links, tones and numbers are
 * not. The AI page builder's status answer: suggestions, readiness reason and style names, with the style ids kept.
 * Other clients get German.
 */

const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
const NBSP = '\u00a0';
/** What must not change with the language: kinds, ids, links, tones, dates and numbers. Every other string is blanked. */
const KEEP = new Set(['kind', 'id', 'url', 'tone', 'date', 'time', 'viz', 'href', 'target', 'icon', 'key', 'align', 'task_id', 'plugin_id', 'entry']);
const skeleton = (data: unknown) => JSON.parse(JSON.stringify(data, (k, v) => (k === 'ms' ? undefined : typeof v === 'string' && !KEEP.has(k) ? '' : v)));
const plain = (s: unknown) => String(s).replace(/\s/g, ' ');

const widget = (type: string, config: Record<string, unknown> = {}): WidgetInst => ({ id: 'w1', type, title: '', config, layout: { lg: { x: 0, y: 0, w: 4, h: 3 } } });

describe('widget views in English and Spanish', () => {
  it('translates a deal list but keeps deal names, stage names and the numbers', () => {
    const view: View = {
      kind: 'list',
      title: 'Deals',
      rows: [{ id: 'd1', title: 'Website-Relaunch', subtitle: `Unbekannt · Neu`, meta: `12.500${NBSP}€`, badge: { text: 'Offen', tone: 'blue' }, url: 'opportunities?pipeline=p1' }],
      total: 1,
      empty: 'Keine Deals mit diesem Filter.',
      url: '/app/opportunities',
    };
    const w = widget('list', { entity: 'deals' });
    const en = localizeView(view, w, 'en') as Extract<View, { kind: 'list' }>;
    expect(en.title).toBe('Deals');
    expect(en.rows[0]).toEqual({ id: 'd1', title: 'Website-Relaunch', subtitle: 'Unknown · Neu', meta: '€12,500', badge: { text: 'Open', tone: 'blue' }, url: 'opportunities?pipeline=p1' });
    expect(en.empty).toBe('No deals match this filter.');
    const es = localizeView(view, w, 'es') as Extract<View, { kind: 'list' }>;
    expect(es.title).toBe('Oportunidades');
    expect(es.rows[0].badge?.text).toBe('Abierta');
    expect(plain(es.rows[0].meta)).toBe('12.500 €');
    expect(es.rows[0].subtitle).toBe('Desconocido · Neu');
    expect(view.rows[0].subtitle).toBe('Unbekannt · Neu');
  });

  it('keeps a contact tag as badge, translates task, ticket and inbox words', () => {
    const contacts: View = { kind: 'list', title: 'Kontakte', rows: [{ id: 'c1', title: 'Vera', badge: { text: 'Offen', tone: 'blue' } }] };
    const c = localizeView(contacts, widget('list', { entity: 'contacts' }), 'en') as Extract<View, { kind: 'list' }>;
    expect(c.title).toBe('Contacts');
    expect(c.rows[0].badge?.text).toBe('Offen');

    const tasks: View = {
      kind: 'list',
      rows: [
        { id: 't1', title: 'Angebot schicken', meta: 'Heute', badge: { text: 'Überfällig', tone: 'red' } },
        { id: 't2', title: 'Rückruf', meta: '09.12.', badge: { text: 'Hoch', tone: 'yellow' } },
      ],
      empty: 'Nichts zu tun – gut so.',
    };
    const t = localizeView(tasks, widget('tasks'), 'es') as Extract<View, { kind: 'list' }>;
    expect(t.rows.map((r) => [r.title, r.meta, r.badge?.text])).toEqual([
      ['Angebot schicken', 'Hoy', 'Vencida'],
      ['Rückruf', '09/12', 'Alta'],
    ]);
    expect(t.empty).toBe('Nada pendiente: todo en orden.');

    const tickets: View = { kind: 'list', rows: [{ id: 'k1', title: '#4 Drucker', subtitle: 'Anna · Neu', badge: { text: 'hoch', tone: 'yellow' } }] };
    expect((localizeView(tickets, widget('list', { entity: 'tickets' }), 'en') as any).rows[0]).toMatchObject({ title: '#4 Drucker', subtitle: 'Anna · Neu', badge: { text: 'high' } });

    const inbox: View = { kind: 'list', rows: [{ id: 'v1', title: 'Unbekannt', subtitle: 'Hallo, ist das Angebot noch gültig?', badge: { text: '3 neu', tone: 'blue' } }, { id: 'v2', title: 'Anna Berg' }], empty: 'Alles gelesen.' };
    const i = localizeView(inbox, widget('inbox'), 'en') as Extract<View, { kind: 'list' }>;
    expect(i.rows.map((r) => [r.title, r.subtitle, r.badge?.text])).toEqual([
      ['Unknown', 'Hallo, ist das Angebot noch gültig?', '3 new'],
      ['Anna Berg', undefined, undefined],
    ]);
    expect((localizeView(inbox, widget('inbox'), 'es') as any).rows[0].badge.text).toBe('3 sin leer');
  });

  it('writes day labels and figures the language’s way', () => {
    const agenda: View = {
      kind: 'agenda',
      days: [
        { date: '2026-12-09', label: 'Heute', items: [{ id: 'a1', time: '09:30', title: 'Unbekannt', subtitle: 'Beratung · Unbekannt' }] },
        { date: '2026-12-11', label: 'Fr., 11.12.', items: [] },
      ],
      empty: 'Keine Termine in den nächsten 7 Tagen.',
    };
    const en = localizeView(agenda, widget('agenda'), 'en') as Extract<View, { kind: 'agenda' }>;
    expect(en.days.map((d) => d.label)).toEqual(['Today', 'Fri 11/12']);
    expect(en.days[0].items[0]).toMatchObject({ time: '09:30', title: 'Unknown', subtitle: 'Beratung · Unknown' });
    expect(en.empty).toBe('No appointments in the next 7 days.');
    const es = localizeView(agenda, widget('agenda'), 'es') as Extract<View, { kind: 'agenda' }>;
    expect(es.days[0].label).toBe('Hoy');
    expect(es.days[1].label).toMatch(/^vie\.?,? 11\/12$/);
    expect(es.days.map((d) => d.date)).toEqual(['2026-12-09', '2026-12-11']);

    const calc: View = { kind: 'numbers', title: 'Mein Szenario', items: [{ label: 'Marge', value: 0.31, format: 'percent' }, { label: 'Break-even', value: '7 Kunden' }], hint: 'Schätzung, keine Steuerberatung' };
    const c = localizeView(calc, widget('calc'), 'en') as Extract<View, { kind: 'numbers' }>;
    expect(c.title).toBe('Mein Szenario');
    expect(c.items).toEqual([{ label: 'Margin', value: 0.31, format: 'percent' }, { label: 'Break-even', value: '7 customers' }]);
    expect(c.hint).toBe('Estimate, not tax advice');
  });

  it('translates the quota widgets with their period, pace and money', () => {
    const quota: View = {
      kind: 'numbers',
      title: 'Meine Quote März 2026',
      items: [
        { label: 'Erreicht', value: `12.500${NBSP}€` },
        { label: 'Ziel', value: `20.000${NBSP}€` },
        { label: 'Erreichung', value: 63, format: 'percent', tone: 'red' },
        { label: 'Gewichtete Pipeline', value: `4.000${NBSP}CHF` },
      ],
      hint: 'Im Rückstand – noch 12 Tage, 61 % der Zeit sind um',
      url: 'sales',
    };
    const w = widget('quota_attainment', { who: 'me' });
    const en = localizeView(quota, w, 'en') as Extract<View, { kind: 'numbers' }>;
    expect(en.title).toBe('My quota March 2026');
    expect(en.items.map((i) => [i.label, typeof i.value === 'string' ? plain(i.value) : i.value])).toEqual([
      ['Achieved', '€12,500'],
      ['Target', '€20,000'],
      ['Attainment', 63],
      ['Weighted pipeline', 'CHF 4,000'],
    ]);
    expect(en.hint).toBe('Behind – 12 days left, 61% of the time has elapsed');
    const es = localizeView(quota, w, 'es') as Extract<View, { kind: 'numbers' }>;
    expect(es.title).toBe('Mi cuota marzo de 2026');
    expect(es.hint).toBe('Con retraso: quedan 12 días y ha transcurrido el 61 % del tiempo');
    expect((localizeView({ kind: 'numbers', title: 'Quote Q4 2026', items: [] }, w, 'en') as any).title).toBe('Quota Q4 2026');
    const missing: View = { kind: 'message', text: `Du hast 3.000${NBSP}€ gewonnen – eine Quote für dich fehlt noch.`, tone: 'yellow', action: { label: 'Zu den Quoten', url: 'sales' } };
    expect(localizeView(missing, w, 'en')).toEqual({ kind: 'message', text: 'You have won €3,000 – there is no quota for you yet.', tone: 'yellow', action: { label: 'Go to quotas', url: 'sales' } });

    const board: View = {
      kind: 'table',
      title: 'Rangliste Q4 2026',
      columns: [
        { key: 'rank', label: '#' },
        { key: 'name', label: 'Name' },
        { key: 'achieved', label: 'Gewonnener Umsatz', align: 'right' },
        { key: 'attainment', label: 'Quote', align: 'right' },
      ],
      rows: [
        { rank: 1, name: 'Chef (du)', achieved: `3.000${NBSP}€`, attainment: '45 %' },
        { rank: 2, name: 'Anna', achieved: `1.000${NBSP}€`, attainment: '–' },
      ],
      empty: 'In dieser Periode wurde noch nichts gewonnen.',
    };
    const lb = widget('sales_leaderboard');
    const ben = localizeView(board, lb, 'en') as Extract<View, { kind: 'table' }>;
    expect(ben.title).toBe('Leaderboard Q4 2026');
    expect(ben.columns.map((c) => c.label)).toEqual(['#', 'Name', 'Won revenue', 'Quota']);
    expect(ben.rows).toEqual([
      { rank: 1, name: 'Chef (you)', achieved: '€3,000', attainment: '45%' },
      { rank: 2, name: 'Anna', achieved: '€1,000', attainment: '–' },
    ]);
    const bes = localizeView(board, lb, 'es') as Extract<View, { kind: 'table' }>;
    expect(bes.rows[0]).toMatchObject({ name: 'Chef (tú)', attainment: '45 %' });
    expect(bes.columns.map((c) => c.label)).toEqual(['#', 'Nombre', 'Ingresos ganados', 'Cuota']);
  });

  it('keeps the names people chose: saved reports, pipelines, stages, own funnels', () => {
    const report: View = { kind: 'report', viz: 'kpi', result: { x: 1 }, title: 'Offene Deals' };
    expect(localizeView(report, widget('kpi', { report_id: 'r1' }), 'en').title).toBe('Offene Deals');
    expect(localizeView(report, widget('kpi', { preset: 'open_deals' }), 'en').title).toBe('Open deals');
    expect(localizeView(report, widget('kpi', { preset: 'open_deals' }), 'en')).toMatchObject({ result: { x: 1 }, viz: 'kpi' });

    const kanban: View = {
      kind: 'kanban',
      title: 'Vertrieb',
      columns: [{ id: 's1', title: 'Neu', count: 1, sum: 12500, cards: [{ id: 'd1', title: 'Website', subtitle: 'Unbekannt', meta: `12.500${NBSP}€` }] }],
      empty: 'Keine Deals in dieser Pipeline.',
    };
    const k = localizeView(kanban, widget('pipeline'), 'en') as Extract<View, { kind: 'kanban' }>;
    expect(k.title).toBe('Vertrieb');
    expect(k.columns[0]).toEqual({ id: 's1', title: 'Neu', count: 1, sum: 12500, cards: [{ id: 'd1', title: 'Website', subtitle: 'Unknown', meta: '€12,500' }] });

    const funnel: View = { kind: 'table', title: 'Funnel-Auswertung', columns: [{ key: 'name', label: 'Funnel' }, { key: 'reach', label: 'Bis zum Ende', align: 'right' }], rows: [{ name: 'Gratis-Video', reach: '12,5 %' }] };
    const f = localizeView(funnel, widget('funnel_overview'), 'es') as Extract<View, { kind: 'table' }>;
    expect(f.title).toBe('Análisis de funnels');
    expect(f.rows).toEqual([{ name: 'Gratis-Video', reach: '12,5 %' }]);
    expect((localizeView(funnel, widget('funnel_overview'), 'en') as any).rows).toEqual([{ name: 'Gratis-Video', reach: '12.5%' }]);

    const wiki: View = { kind: 'markdown', text: 'Heute: Teamrunde', title: 'Regeln' };
    expect(localizeView(wiki, widget('wiki'), 'en')).toEqual(wiki);
  });

  it('translates locked reasons, button reasons and guard refusals', () => {
    const embed: View = { kind: 'locked', reason: 'evil.example ist nicht freigegeben – ein Admin kann die Adresse unter Boards → Einbettungen erlauben' };
    expect(localizeView(embed, widget('embed'), 'en')).toEqual({ kind: 'locked', reason: 'evil.example is not approved – an admin can allow the address under Boards → Embeds' });
    // the app's guards (server/i18n/errors-*.ts)
    expect(localizeView({ kind: 'locked', reason: 'Kein Zugriff auf „Opportunities“' }, widget('pipeline'), 'en')).toEqual({ kind: 'locked', reason: 'No access to “Opportunities”' });
    const plan: View = { kind: 'locked', reason: '„Personal (Mitarbeiter, Abwesenheiten)“ ist in deinem Tarif „Starter“ nicht enthalten. Für diesen Bereich bitte auf einen größeren Tarif wechseln (Einstellungen → Abo & Rechnung).' };
    expect(localizeView(plan, widget('kpi'), 'en')).toEqual({ kind: 'locked', reason: '“People (staff, absences)” is not included in your “Starter” plan. For this area, please switch to a larger plan (Settings → Subscription & billing).' });
    const actions: View = {
      kind: 'actions',
      actions: [
        { id: '0', label: 'Lead anlegen', kind: 'workflow', target: '', enabled: false, why: 'Dafür fehlt dir das Recht „Automationen“.' },
        { id: '1', label: 'Zu den Kontakten', kind: 'page', target: 'contacts', href: '/app/contacts', enabled: true },
      ],
    };
    const es = localizeView(actions, widget('actions'), 'es') as Extract<View, { kind: 'actions' }>;
    expect(es.actions[0]).toMatchObject({ label: 'Lead anlegen', why: 'Para esto te falta el permiso “Automatizaciones”.' });
    expect(es.actions[1]).toEqual(actions.actions[1]);
    expect(localizeView({ kind: 'message', text: 'Dieses Widget („alt_widget“) ist auf diesem Server nicht verfügbar.', tone: 'yellow' }, widget('alt_widget'), 'en')).toMatchObject({ text: 'This widget (“alt_widget”) is not available on this server.' });
  });

  it('returns the data unchanged without a language', () => {
    const data = { w1: { view: { kind: 'message', text: 'Unbekannte Liste.' } as View, ms: 3 } };
    expect(localizeBoardData(data, { v: 1, widgets: [widget('list')] }, null)).toBe(data);
    expect(localizeBoardData(data, { v: 1, widgets: [widget('list')] }, 'en').w1).toEqual({ view: { kind: 'message', text: 'Unknown list.' }, ms: 3 });
  });
});

describe('board data and the AI page builder over the API', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  let boardId = '';
  let ids: Record<string, string> = {};
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
    const [pipe] = (await t.api.get('/api/pipelines')).data;
    expect((await t.api.post('/api/opportunities', { pipeline_id: pipe.id, contact: { email: 'kunde@example.com', first_name: 'Kunde' }, name: 'Website-Relaunch', value: 12500 })).status).toBe(200);
    expect((await t.api.post('/api/contacts', { email: 'vera@example.com', first_name: 'Vera', tags: ['Offen'] })).status).toBe(200);
    const wf = (await t.api.post('/api/workflows', { name: 'Neuer Lead', trigger: { type: 'ads.lead', config: { campaign_id: '1' } }, steps: [{ type: 'add_tag', tags: ['lead'] }] })).data;
    boardId = (await t.api.post('/api/boards', { name: 'Cockpit', scope: 'shared' })).data.id;
    const ops = [
      { op: 'add', type: 'kpi', config: { preset: 'open_pipeline_value' } },
      { op: 'add', type: 'list', config: { entity: 'deals' } },
      { op: 'add', type: 'list', config: { entity: 'contacts' } },
      { op: 'add', type: 'pipeline', config: {} },
      { op: 'add', type: 'agenda', config: { days: 3 } },
      { op: 'add', type: 'inbox', config: { only_unread: true } },
      { op: 'add', type: 'tasks', config: { mine: false, due: 'any' } },
      { op: 'add', type: 'wiki', config: {} },
      { op: 'add', type: 'calc', config: {} },
      { op: 'add', type: 'plugin', config: {} },
      { op: 'add', type: 'embed', config: {} },
      { op: 'add', type: 'actions', config: { actions: [{ label: 'Lead starten', kind: 'workflow', workflow_id: wf.id }] } },
      { op: 'add', type: 'quota_attainment', config: { who: 'me' } },
      { op: 'add', type: 'sales_leaderboard', config: {} },
      { op: 'add', type: 'funnel_overview', config: {} },
    ];
    const r = await t.api.post(`/api/boards/${boardId}/patch`, { ops });
    expect(r.status, JSON.stringify(r.data)).toBe(200);
    const spec = (await t.api.get(`/api/boards/${boardId}`)).data.spec;
    ids = Object.fromEntries(spec.widgets.map((w: any) => [w.type === 'list' ? `list_${w.config.entity}` : w.type, w.id]));
  }, 60_000);
  afterAll(() => t.close());

  const load = async (headers?: Record<string, string>) => {
    const r = await t.api.get(`/api/boards/${boardId}/data`, headers);
    expect(r.status, JSON.stringify(r.data)).toBe(200);
    return r.data.data as Record<string, { view: any; ms: number }>;
  };

  it('sends the widgets’ texts in the language of the web app, German to everyone else', async () => {
    const de = await load();
    const en = await load(EN);
    const es = await load(ES);
    expect(skeleton(await load({ 'x-pghl-lang': 'de' }))).toEqual(skeleton(de));
    const v = (d: typeof de, type: string) => d[ids[type]].view;

    expect(v(de, 'kpi').title).toBe('Offener Pipeline-Wert');
    expect(v(en, 'kpi').title).toBe('Open pipeline value');
    expect(v(es, 'kpi').title).toBe('Valor abierto del pipeline');
    // the report's own labels are translated in the browser (ReportKit → localResult)
    const timeless = (x: unknown) => JSON.parse(JSON.stringify(x, (k, val) => (k === 'ms' ? undefined : val)));
    expect(timeless(v(en, 'kpi').result)).toEqual(timeless(v(de, 'kpi').result));

    expect(v(de, 'list_deals')).toMatchObject({ title: 'Deals', rows: [{ title: 'Website-Relaunch', badge: { text: 'Offen' } }] });
    expect(plain(v(de, 'list_deals').rows[0].meta)).toBe('12.500 €');
    expect(v(en, 'list_deals')).toMatchObject({ title: 'Deals', rows: [{ title: 'Website-Relaunch', meta: '€12,500', badge: { text: 'Open', tone: 'blue' } }] });
    expect(v(es, 'list_deals')).toMatchObject({ title: 'Oportunidades', rows: [{ title: 'Website-Relaunch', badge: { text: 'Abierta' } }] });
    expect(v(en, 'list_deals').rows[0].subtitle).toBe(v(de, 'list_deals').rows[0].subtitle);

    expect(v(en, 'list_contacts').title).toBe('Contacts');
    expect(v(en, 'list_contacts').rows.find((r: any) => r.title === 'Vera').badge.text).toBe('Offen');

    expect(v(en, 'pipeline').columns.map((c: any) => c.title)).toEqual(v(de, 'pipeline').columns.map((c: any) => c.title));
    expect(v(de, 'agenda').empty).toBe('Keine Termine in den nächsten 3 Tagen.');
    expect(v(en, 'agenda').empty).toBe('No appointments in the next 3 days.');
    expect(v(es, 'agenda').empty).toBe('No hay citas en los próximos 3 días.');
    expect(v(en, 'inbox').empty).toBe('All read.');
    expect(v(es, 'tasks').empty).toBe('No hay tareas abiertas.');
    expect(v(en, 'wiki')).toEqual({ kind: 'message', text: 'Choose a wiki page in the settings.', tone: 'gray' });
    expect(v(es, 'calc').text).toBe('Elige un escenario de la calculadora de beneficios en la configuración.');
    expect(v(en, 'plugin').text).toBe('Choose a plugin widget in the settings.');
    expect(v(es, 'embed').text).toBe('Indica una dirección en la configuración.');
    expect(v(de, 'actions').actions[0]).toMatchObject({ label: 'Lead starten', why: 'Die Automation ist nicht aktiv.', enabled: false });
    expect(v(en, 'actions').actions[0]).toMatchObject({ label: 'Lead starten', why: 'The automation is not active.', enabled: false });

    const quota = v(de, 'quota_attainment');
    expect(quota).toMatchObject({ kind: 'message', text: 'Für dich ist in dieser Periode noch keine Quote hinterlegt.' });
    expect(v(en, 'quota_attainment')).toMatchObject({ text: 'No quota has been set for you in this period yet.', action: { label: 'Go to quotas', url: 'sales' } });
    expect(v(es, 'quota_attainment').action.label).toBe('Ir a las cuotas');

    const board = v(de, 'sales_leaderboard');
    expect(board.title).toMatch(/^Rangliste \S+ \d{4}$/);
    expect(v(en, 'sales_leaderboard').title).toMatch(/^Leaderboard (January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/);
    expect(v(es, 'sales_leaderboard').title).toMatch(/^Clasificación [a-z]+ de \d{4}$/);
    expect(v(en, 'sales_leaderboard').columns.map((c: any) => c.label)).toEqual(['#', 'Name', 'Won revenue', 'Quota']);
    expect(v(en, 'sales_leaderboard').empty).toBe('Nothing has been won in this period yet.');

    expect(v(en, 'funnel_overview')).toMatchObject({ title: 'Funnel analytics', empty: 'No visitors counted yet – as soon as your pages are visited, they will appear here.' });
    expect(v(es, 'funnel_overview').columns.map((c: any) => c.label)).toEqual(['Embudo', 'Visitantes', 'Hasta el final', 'Conversión', 'Ingresos']);

    // kinds, ids, links, tones, dates and numbers are the same in every language
    expect(skeleton(en)).toEqual(skeleton(de));
    expect(skeleton(es)).toEqual(skeleton(de));
  });

  it('only translates the requested widgets, and the automation status in the settings panel', async () => {
    const one = (await t.api.get(`/api/boards/${boardId}/data?ids=${ids.wiki}`, ES)).data.data;
    expect(Object.keys(one)).toEqual([ids.wiki]);
    expect(one[ids.wiki].view.text).toBe('Elige una página del wiki en la configuración.');
    const de = (await t.api.get('/api/boards/options/workflows')).data.options;
    const en = (await t.api.get('/api/boards/options/workflows', EN)).data.options;
    expect(de[0]).toMatchObject({ label: 'Neuer Lead', hint: 'Entwurf' });
    expect(en[0]).toMatchObject({ value: de[0].value, label: 'Neuer Lead', hint: 'draft' });
  });

  it('sends the AI page builder’s suggestions, reason and styles in the language of the web app, with the same style ids', async () => {
    const de = (await t.api.get('/api/site-ai/status')).data;
    const en = (await t.api.get('/api/site-ai/status', EN)).data;
    const es = (await t.api.get('/api/site-ai/status', ES)).data;
    expect(de.examples[0]).toBe('Landingpage für meinen Malerbetrieb in Köln: kostenloses Angebot für Innenanstrich anfordern.');
    expect(en.examples[0]).toBe('Landing page for my painting business in Cologne: request a free quote for interior painting.');
    expect(es.examples).toHaveLength(de.examples.length);
    expect(es.examples.every((e: string, i: number) => e !== de.examples[i])).toBe(true);
    const style = (s: any, id: string) => s.options.styles.find((x: any) => x.id === id);
    expect(style(de, 'handwerk')).toMatchObject({ name: 'Handwerksbetrieb', category: 'Handwerk & Lokal' });
    expect(style(en, 'handwerk')).toMatchObject({ name: 'Trade business', category: 'Trades & local' });
    expect(style(es, 'handwerk')).toMatchObject({ name: 'Empresa de oficios' });
    for (const l of [en, es]) {
      expect(l.options.styles.map((s: any) => [s.id, s.kind, s.brand])).toEqual(de.options.styles.map((s: any) => [s.id, s.kind, s.brand]));
      expect(l.options.styles.every((s: any, i: number) => s.name !== de.options.styles[i].name || s.name === 'Podcast')).toBe(true);
      expect({ ...l.options, styles: [] }).toEqual({ ...de.options, styles: [] });
      expect(l.commands).toEqual(de.commands);
      expect(l.ready).toBe(de.ready);
    }
    if (de.reason) expect(en.reason).not.toBe(de.reason);
  });
});
