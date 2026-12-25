import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { readCatalog } from '../scripts/i18n-check.mjs';
import { PERMISSIONS } from '../server/core/permissions';
import { errorText } from '../server/i18n/errors-en';
import { errorTextOf } from '../server/i18n/errors';
import { CALLS_TEXTS } from '../server/i18n/data/calls';
import { CHANNELS_TEXTS } from '../server/i18n/data/channels';
import { APPROVAL_TEXTS, LABEL_TEXTS, localizeLabels } from '../server/i18n/data/labels';
import { WERKSTATT_TEXTS } from '../server/i18n/data/werkstatt';
import type { DataDict } from '../server/i18n/data';
import { EXAMPLES as AGENT_EXAMPLES } from '../server/modules/agent-ai';
import { LABEL as APPROVAL_LABEL } from '../server/modules/social-approval';
import { EXAMPLES as WORKFLOW_EXAMPLES } from '../server/modules/wfai';
import { diffSummary } from '../server/modules/wfx-tools';
import { CHART_PRESETS, KPI_PRESETS } from '../server/services/boards-presets';
import { OVERFLOW_LABEL, STRATEGY_LABEL } from '../server/services/call-groups';
import { BROADCAST_CHANNELS } from '../server/services/community-growth';
import { RULE_LABELS } from '../server/services/community-gamify';
import { CHANNEL_LABEL, STATUS_LABEL } from '../server/services/consent-model';
import { REASON_LABEL as DUPLICATE_LABEL } from '../server/services/contact-dedupe';
import { TABLE_LABEL } from '../server/services/contact-merge';
import { MAIL_PROVIDERS } from '../server/services/email-providers';
import { CAPABILITY_LABEL } from '../server/services/genmedia/types';
import { checkCompliance } from '../server/services/invoice-model';
import { NODE_LABEL } from '../server/services/ivr';
import { SERVICES } from '../server/services/legal-texts';
import { METRIC_LABEL as AB_LABEL } from '../server/services/mk-ab';
import { LEVEL_LABEL as REPUTATION_LABEL } from '../server/services/mk-reputation';
import * as os from '../server/services/openshorts';
import { METRIC_LABEL, PACE_LABEL } from '../server/services/quotas';
import { ENTITY_LABEL, LEVEL_LABEL } from '../server/services/record-access';
import { SMS_PROVIDERS } from '../server/services/sms-providers';
import { CARRIERS, countryNames } from '../server/services/store-model';
import { LANGUAGES, RECYCLE_KINDS } from '../server/services/video-recycle';
import { PRO_FEATURES, proProblem } from '../server/services/werkstatt/license';
import { NAMES } from '../server/services/werkstatt/names';
import { germanWords } from './i18n-german';

/**
 * Labels the server sends in German and the web app translates where it shows them: `t(kind.label)`. The check over the source
 * files cannot see such a key, so a new notification kind, agent tool or webhook trigger without an entry is noticed here.
 */
const errorTextEs = errorTextOf('es')!;
const LANGS = ['en', 'es'] as const;
const missing = (ns: string, texts: Iterable<string>) =>
  LANGS.flatMap((l) => {
    const known = new Set([ns, 'core'].flatMap((n) => [...readCatalog(`web/src/i18n/${l}/${n}.ts`).keys()]));
    return [...new Set(texts)].filter((x) => x && !known.has(x)).map((x) => `${l}/${ns}.ts: ${x}`);
  });

describe('labels from the server have an entry in the web catalogs', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  const get = async (path: string, headers?: Record<string, string>) => (await t.api.get(path, headers)).data;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
  });
  afterAll(() => t.close());

  it('push notification kinds', async () => {
    const kinds: Record<string, string> = (await get('/api/push')).kinds;
    expect(Object.keys(kinds).length).toBeGreaterThan(15);
    expect(missing('settings', Object.values(kinds))).toEqual([]);
    expect(kinds.werkstatt.startsWith(`${NAMES.werkstatt}: `)).toBe(true);
  });

  it('titles and groups of the agent tools', async () => {
    const tools: { title: string; group: string }[] = await get('/api/agent/tools');
    expect(tools.length).toBeGreaterThan(100);
    expect(missing('agenttools', tools.flatMap((x) => [x.title, x.group]))).toEqual([]);
  });

  it('webhook triggers and their filters', async () => {
    const triggers: { label: string; description: string; filters: { label: string }[] }[] = await get('/api/hooks/triggers');
    expect(triggers.length).toBeGreaterThan(5);
    expect(missing('integrations', triggers.flatMap((x) => [x.label, x.description, ...x.filters.map((f) => f.label)]))).toEqual([]);
  });

  it('font names and collection templates of the website editor', async () => {
    const site = (await t.api.post('/api/funnels', { name: 'Testseite', kind: 'website' })).data;
    const { presets } = await get(`/api/funnels/${site.id}/collection-presets`);
    expect(presets.length).toBeGreaterThan(3);
    expect(missing('sites', presets.flatMap((p: any) => [p.name, p.description, ...p.fields.map((f: any) => f.label)]))).toEqual([]);
    const { fonts } = await get(`/api/funnels/${site.id}/design`);
    expect(fonts.length).toBeGreaterThan(5);
    expect(missing('sites', fonts.map((f: any) => f.label))).toEqual([]);
  });

  it('says why the AI cannot work in the language of the web app', async () => {
    for (const path of ['/api/workflow-ai/status', '/api/agent-ai/status']) {
      const de = await get(path);
      expect(de.ready, path).toBe(false);
      expect(de.reason, path).toMatch(/KI|Schlüssel/);
      const en = await get(path, { 'x-pghl-lang': 'en' });
      expect(en.reason, path).toMatch(/AI|API key/);
      expect(en.reason, path).not.toMatch(/KI|Schlüssel/);
    }
  });

  it('lists come in German, and in English or Spanish when the web app asks for it', async () => {
    const en = { 'x-pghl-lang': 'en' };
    const word = /[äöüß]|\b(und|oder|für|mit|der|die|das|nicht|kein|keine|eigene|eigener|von|bei|nach|wie)\b/i;
    /** All strings under these fields, at any depth. */
    const strings = (v: any, names: string[], on = false): string[] =>
      typeof v === 'string' ? (on ? [v] : []) : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => strings(x, names, on || (!Array.isArray(v) && names.includes(k)))) : [];
    for (const [path, names] of [
      ['/api/permissions', []],
      ['/api/role-templates', ['permissions']],
      ['/api/sales/access', ['label']],
      ['/api/contact-duplicates', ['reasons']],
      ['/api/quotas', ['metric_labels', 'label']],
      ['/api/workflows/meta', ['recipes']],
      ['/api/workflow-ai/status', ['examples']],
      ['/api/agent-ai/status', ['examples']],
      ['/api/telephony/groups/meta', ['strategies', 'overflows']],
      ['/api/telephony/ivr/meta', ['node_types']],
      ['/api/store/settings', ['carriers', 'countries']],
      ['/api/video-studio', ['languages', 'layouts', 'subtitle_styles', 'hook_styles', 'formats']],
      ['/api/genmedia/meta', ['providers', 'capabilities']],
      ['/api/legal/services', ['label']],
      ['/api/deliverability/reputation', ['thresholds', 'level_labels', 'label']],
      ['/api/settings/channels/mail', ['fields', 'signed']],
      ['/api/settings/channels/sms', ['fields', 'signed']],
    ] as [string, string[]][]) {
      const of = (x: any) => strings(x, names, !names.length);
      const a = of(await get(path));
      const b = of(await get(path, en));
      expect(b.length, path).toBe(a.length);
      expect(a.length, path).toBeGreaterThan(0);
      expect(b, path).not.toEqual(a);
      expect(b.filter((s) => word.test(s)), path).toEqual([]);
    }
  });
});

describe('texts the server builds, in the language of the web app', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
  });
  afterAll(() => t.close());
  const HEADERS = { en: { 'x-pghl-lang': 'en' }, es: { 'x-pghl-lang': 'es' } };

  it('where a social post is in the approval by the client, and why it was not scheduled', async () => {
    const posts = Object.keys(APPROVAL_LABEL).map((status) => ({ content: `Beitrag für ${status}`, integration_ids: ['x'] }));
    const made = await t.api.post('/api/social-approvals', { title: 'Oktober', posts }, HEADERS.en);
    expect(made.data.approvals.map((a: any) => a.status_label)).toEqual(posts.map(() => 'Awaiting approval'));
    for (const status of Object.keys(APPROVAL_LABEL)) t.app.db.run('UPDATE social_approvals SET status = ?, error = ? WHERE content = ?', status, status === 'approved' ? 'Social Planner nicht verfügbar' : '', `Beitrag für ${status}`);
    const labels = async (h?: Record<string, string>) => Object.fromEntries((await t.api.get('/api/social-approvals', h)).data.map((a: any) => [a.status, a.status_label]));
    expect(await labels()).toEqual(APPROVAL_LABEL);
    expect(await labels(HEADERS.en)).toEqual({ pending: 'Awaiting approval', approved: 'Approved', changes: 'Changes requested', rejected: 'Rejected', scheduled: 'Approved & scheduled' });
    expect(await labels(HEADERS.es)).toEqual({ pending: 'Pendiente de aprobación', approved: 'Aprobado', changes: 'Cambios solicitados', rejected: 'Rechazado', scheduled: 'Aprobado y programado' });
    const row = (await t.api.get('/api/social-approvals', HEADERS.en)).data.find((a: any) => a.status === 'approved');
    expect(row).toMatchObject({ content: 'Beitrag für approved', error: 'Social Planner not available' });
    const again = await t.api.post(`/api/social-approvals/${row.id}/schedule`, {}, HEADERS.es);
    expect(again.data.status_label).toBe('Aprobado');
    expect(germanWords(again.data.error)).toEqual([]);
  });

  it('the Pro features and what a missing licence means', async () => {
    const features = async (path: string, h?: Record<string, string>) => (await t.api.get(path, h)).data.license.features.map((f: any) => f.label);
    for (const path of ['/api/flags', '/api/marktplatz', '/api/werkstatt/me', '/api/werkstatt/policy']) {
      expect(await features(path), path).toEqual(Object.values(PRO_FEATURES));
      for (const h of Object.values(HEADERS)) expect((await features(path, h)).flatMap((x: string) => germanWords(x)), path).toEqual([]);
      expect(await features(path, HEADERS.en), path).toContain('Installing plugins signed by HyperLevel');
    }
    const stub = t.app.services.license;
    t.app.services.license = { has: () => false };
    try {
      for (const [lang, h] of Object.entries(HEADERS)) {
        const r = await t.api.post('/api/flags', { name: `core.pro-${lang}`, stage: 'percent', percent: 20 }, h);
        expect(r.status).toBe(403);
        expect(r.data.error).toMatch(lang === 'en' ? /^The advanced rollout .* is a Pro feature: it needs a HyperLevel Pro licence/ : /^El despliegue avanzado .* es una función Pro: necesita una licencia HyperLevel Pro/);
        expect(germanWords(r.data.error)).toEqual([]);
      }
      for (const id of Object.keys(PRO_FEATURES) as (keyof typeof PRO_FEATURES)[]) for (const say of [errorText, errorTextEs]) expect(germanWords(say(proProblem(t.app, id)!)), id).toEqual([]);
    } finally {
      t.app.services.license = stub;
    }
  });
});

describe('lists of labels the server translates itself', () => {
  /** Names and examples that read the same in every language. */
  const SAME = new Set(['SMS', 'WhatsApp', 'WhatsApp / Facebook Messenger / Instagram (Meta)', 'Support / Tickets', 'Google Analytics / Google Tag Manager', 'LinkedIn Insight Tag', 'Hotjar / Microsoft Clarity', 'Google Maps', 'DHL', 'DPD', 'Hermes', 'GLS', 'UPS', 'Newsletter']);
  const fields = (p: Record<string, { secrets: { label: string; hint?: string }[]; config: { label: string; hint?: string }[] }>) =>
    Object.values(p).flatMap((s) => [...s.secrets, ...s.config].flatMap((f) => [f.label, f.hint ?? '']));
  const german = /[äöüß]|\b(und|oder|für|mit|eigene[rnms]?|Schlüssel|Geheimnis|Absender|Nummer|Kanal|Versand|Meldungen)\b/;
  const lists: [string, DataDict, string[]][] = [
    ['permission areas', LABEL_TEXTS, Object.values(PERMISSIONS)],
    ['what a role sees', LABEL_TEXTS, [...Object.values(ENTITY_LABEL), ...Object.values(LEVEL_LABEL)]],
    ['duplicates', LABEL_TEXTS, [...Object.values(DUPLICATE_LABEL), ...Object.values(TABLE_LABEL)]],
    ['community', LABEL_TEXTS, [...Object.values(RULE_LABELS), ...Object.values(BROADCAST_CHANNELS)]],
    ['consent', LABEL_TEXTS, [...Object.values(CHANNEL_LABEL), ...Object.values(STATUS_LABEL)]],
    ['services of the privacy policy', LABEL_TEXTS, SERVICES.map((s) => s.label)],
    ['quotas', LABEL_TEXTS, [...Object.values(METRIC_LABEL), ...Object.values(PACE_LABEL)]],
    ['campaigns', LABEL_TEXTS, [...Object.values(AB_LABEL), ...Object.values(REPUTATION_LABEL)]],
    ['dashboard tiles', LABEL_TEXTS, [...Object.values(KPI_PRESETS), ...Object.values(CHART_PRESETS)].map((p) => p.hint)],
    ['video studio', LABEL_TEXTS, [os.DEFAULT_LANGUAGES, os.LAYOUTS, os.SUBTITLE_STYLES, os.HOOK_STYLES, os.FORMATS, LANGUAGES].flatMap((m) => Object.values(m))],
    ['recycled videos', LABEL_TEXTS, Object.values(RECYCLE_KINDS).map((k) => k.label)],
    ['media kinds', LABEL_TEXTS, Object.values(CAPABILITY_LABEL)],
    ['carriers', LABEL_TEXTS, CARRIERS.map(([, name]) => name)],
    ['examples of the AI builders', LABEL_TEXTS, [...AGENT_EXAMPLES, ...WORKFLOW_EXAMPLES]],
    ['ring groups and phone menus', CALLS_TEXTS, [STRATEGY_LABEL, OVERFLOW_LABEL, NODE_LABEL].flatMap((m) => Object.values(m))],
    ['approval of social posts', APPROVAL_TEXTS, Object.values(APPROVAL_LABEL)],
    ['Pro features', WERKSTATT_TEXTS, Object.values(PRO_FEATURES)],
    ['fields of the mail and SMS providers', CHANNELS_TEXTS, [...fields(MAIL_PROVIDERS), ...fields(SMS_PROVIDERS)].filter((x) => german.test(x))],
  ];
  it.each(lists)('%s', (_name, dict, texts) => {
    const open = [...new Set(texts)].filter((x) => x && !SAME.has(x));
    expect(open.length).toBeGreaterThan(0);
    for (const l of LANGS) expect(open.filter((x) => !(x in dict[l])), l).toEqual([]);
  });

  it('translates fields and maps, not the names people typed', () => {
    const row = { label: 'Termine', name: 'Termine', reasons: ['Rabatt 20 % über 10 %'] };
    expect(localizeLabels(row, 'en')).toEqual({ label: 'Appointments', name: 'Termine', reasons: row.reasons });
    expect(localizeLabels(row, 'es', ['reasons']).reasons).toEqual(['Descuento 20 % por encima de 10 %']);
    expect(localizeLabels(row, null)).toBe(row);
    expect(countryNames('en').DE).toBe('Germany');
    expect(countryNames(null).DE).toBe('Deutschland');
  });

  it('says in the language of the web app why a quote cannot go out', () => {
    const de = 'Dieses Angebot braucht vor dem Senden eine interne Genehmigung (Netto-Summe 5.000 € über 3.000 €, Rabatt 20 % über 10 %)';
    expect(errorText(de)).toBe('This quote needs an internal approval before it can be sent (Net total 5.000 € above 3.000 €, discount 20 % above 10 %)');
    expect(errorTextEs(de)).toMatch(/^Este presupuesto necesita una aprobación interna .*descuento 20 % por encima de 10 %\)$/);
  });

  it('says in the language of the web app what an invoice still needs', () => {
    const none = { name: '', address: '', city: '', postal_code: '', country: '', vat_id: '', tax_number: '' } as any;
    const item = { name: '', qty: 1, price_cents: 100000, tax_rate: 19 } as any;
    const base = { kind: 'invoice', total_cents: 119000, seller: none, items: [item], inv_type: 'final', deductions: [], supply_from: '2026-02-01', supply_to: '2026-01-01' };
    const texts = [
      { ...base, tax_mode: 'reverse_charge' as const, tax_note: '', buyer: { ...none, vat_id: 'XX1', leitweg_id: 'abc' } },
      { ...base, tax_mode: 'tax_free' as const, tax_note: 'Steuerfrei gemäß § 4 Nr. … UStG', items: [], buyer: { ...none, name: 'Muster GmbH', vat_id: 'DE123456789', leitweg_id: '04011000-1234512345-99' } },
      { ...base, tax_mode: 'ig_supply' as const, tax_note: '', buyer: none },
    ].flatMap((i) => Object.values(checkCompliance(i)).flat());
    expect(new Set(texts).size).toBeGreaterThan(14);
    const german = /[äöüß]|\b(fehlt|der|die|das|und|oder|bitte|Pflicht|Kunde|Absender|Empfänger)\b/;
    const plain = (s: string) => s.replace(/“[^”]*”|«[^»]*»/g, '');
    for (const t of new Set(texts)) for (const x of [errorText(t), errorTextEs(t)]) expect(german.test(plain(x)) && !/[áéíóúñ]/.test(x), `${t} → ${x}`).toBe(false);
  });
});

describe('what changed between two versions of a workflow', () => {
  const step = (id: string, minutes = 1) => ({ id, type: 'wait', config: { minutes } }) as any;
  const before = { trigger: { type: 'a' }, steps: [step('1'), step('2')] };
  const after = { trigger: { type: 'b' }, steps: [step('1', 2), step('3')], settings: { x: 1 } };

  it('is translated part by part', () => {
    expect(diffSummary(before, after)).toBe('Auslöser geändert · 1 Schritt neu · 1 entfernt · 1 geändert · Einstellungen geändert');
    expect(diffSummary(before, after, 'en')).toBe('Trigger changed · 1 new step · 1 removed · 1 changed · Settings changed');
    expect(diffSummary(undefined, before, 'es')).toBe('Primera versión · 2 pasos');
    expect(diffSummary(before, before, 'en')).toBe('No change to the content');
  });
});
