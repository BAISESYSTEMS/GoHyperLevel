import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { dataText } from '../server/i18n/data.js';
import { CALC_PRESET_TEXTS, CALC_TEXTS } from '../server/i18n/data/calc.js';
import { makeTranslator } from '../server/i18n/translate.js';
import { defaultInput, detailOf, eur, headline, money, resolveInput, run, type CalcInput } from '../server/services/calc-engine.js';
import { formatKpi } from '../server/services/calc-summary.js';
import { PRESETS, presetInput } from '../server/services/calc-presets.js';
import EN_WEB from '../web/src/i18n/en/calc';
import ES_WEB from '../web/src/i18n/es/calc';
import { startTestApp } from './helpers.js';

/**
 * The business calculator in the web app's language (header x-pghl-lang): spec descriptions, preset names, the engine's
 * labels, warnings and sentences, the key figures of saved scenarios and the comparison. German for every other client
 * (API, MCP, native app, CSV). Numbers, ids, keys and the input (plan names, notes, payment methods) stay as they are.
 */
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
const DE = { 'x-pghl-lang': 'de' };

let t: Awaited<ReturnType<typeof startTestApp>>;
beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
});
afterAll(() => t.close());

const get = async (path: string) => {
  const [de, plain, en, es] = await Promise.all([t.api.get(path, DE), t.api.get(path), t.api.get(path, EN), t.api.get(path, ES)]);
  expect([de.status, plain.status, en.status, es.status]).toEqual([200, 200, 200, 200]);
  expect(de.data).toEqual(plain.data);
  return { de: plain.data, en: en.data, es: es.data };
};
const post = async (path: string, body: unknown) => {
  const [de, plain, en, es] = await Promise.all([t.api.post(path, body, DE), t.api.post(path, body), t.api.post(path, body, EN), t.api.post(path, body, ES)]);
  expect([de.status, plain.status, en.status, es.status]).toEqual([200, 200, 200, 200]);
  expect(de.data).toEqual(plain.data);
  return { de: plain.data, en: en.data, es: es.data };
};

/** The answer with every text blanked: what must not change with the language (numbers, keys, ids, the input). */
const shape = (v: unknown): unknown => (typeof v === 'string' ? '' : Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'input' ? x : shape(x)])) : v);

/** Language-neutral words the dictionary keeps (English loanwords and abbreviations). */
const NEUTRAL = new Set(['Hosting', 'Marketing', 'Support', 'Matrix', 'Name', 'EBIT', 'LTV / CAC']);
/** Data a person typed or a preset's example input: never translated on the server. */
const USER_DATA = new Set(['input', 'plans', 'addons', 'payment_methods', 'name', 'note', 'created_by', 'default']);
/** A text a person reads (words, not an id, key, date or number). */
const isText = (s: string) => !NEUTRAL.has(s) && /[a-zäöüß]{3,}/i.test(s) && (/\s/.test(s) || /[äöüß]/i.test(s) || /^[A-ZÄÖÜ][a-zäöüß-]+$/.test(s));

/** Paths whose German text came back unchanged in the other language. */
function untranslated(de: unknown, other: unknown, keep: ReadonlySet<string>, path = ''): string[] {
  if (typeof de === 'string') return de === other && isText(de) && !keep.has(de) ? [`${path}: ${de}`] : [];
  if (Array.isArray(de)) return de.flatMap((v, i) => untranslated(v, (other as unknown[])?.[i], keep, `${path}[${i}]`));
  if (de && typeof de === 'object') return Object.entries(de).flatMap(([k, v]) => (USER_DATA.has(k) ? [] : untranslated(v, (other as Record<string, unknown>)?.[k], keep, path ? `${path}.${k}` : k)));
  return [];
}
/** Plan names can be column labels (matrix by plan): they are the input's, so they stay. */
const userTexts = (i: CalcInput) => new Set(i.pricing.plans.map((p) => p.name));
const fullyTranslated = (r: { de: unknown; en: unknown; es: unknown }, keep: ReadonlySet<string> = new Set()) => {
  expect(untranslated(r.de, r.en, keep)).toEqual([]);
  expect(untranslated(r.de, r.es, keep)).toEqual([]);
  expect(shape(r.en)).toEqual(shape(r.de));
  expect(shape(r.es)).toEqual(shape(r.de));
};

/** Inputs that reach every branch of the engine's texts: warnings, taxes, break-even, column labels. */
const EDGE: Record<string, Record<string, unknown>> = {
  breakevenOne: { costs: { fixed: { servers_tools: 10, insurance: 0, marketing: 0, other: 0 } }, pricing: { plans: [{ name: 'X', base_price: 500 }] } },
  breakevenNever: { pricing: { plans: [{ name: 'X', base_price: 1 }] } },
  noRevenue: { pricing: { plans: [{ name: 'X', base_price: 0 }] } },
  smallBusinessOver100k: { vat: { kleinunternehmer: true }, customers: { count: 1000 } },
  smallBusinessOver25k: { vat: { kleinunternehmer: true }, customers: { count: 100 } },
  corporation: { tax: { legal_form: 'kapitalgesellschaft', kst: { distribution_pct: 50 } }, customers: { count: 1000 }, pricing: { price_basis: 'gross' } },
  shares: { customers: { count: 1000, unit_mix: [{ units: 1, share: 50 }] }, pricing: { plans: [{ name: 'A', mix: 50 }, { name: 'B', mix: 20 }] }, costs: { variable: { payment: { methods: [{ label: 'Karte (EU)', share: 50 }] } } } },
  everyCost: { tax: { church: { enabled: true }, vorsorge_monat: 500 }, customers: { count: 2000 }, costs: { fixed: { salaries: 1000 }, variable: { referral: { share: 50 }, app_store: { share: 20 }, other: { per_customer: 1 } } } },
  factorBase: { matrix: { columns: 'factor' } },
  factorUnit: { pricing: { plans: [{ name: 'X', base_price: 0, unit_price: 10 }] }, matrix: { columns: 'factor' } },
  factorSetup: { pricing: { plans: [{ name: 'X', base_price: 0, setup_fee: 500 }] }, matrix: { columns: 'factor' } },
  factorMulti: { pricing: { plans: [{ name: 'A', mix: 50 }, { name: 'B', mix: 50 }] }, matrix: { columns: 'factor' } },
  planUnnamed: { pricing: { plans: [{ name: '', mix: 50 }, { name: 'B', mix: 50, base_price: 99 }] }, matrix: { columns: 'plan' } },
};

describe('reference data', () => {
  it('describes every field of the schema in the app language', async () => {
    const r = await get('/api/calc/schema');
    fullyTranslated(r);
    expect(r.de.title).toBe('HyperLevel Gewinnrechner');
    expect(r.en.title).toBe('HyperLevel profit calculator');
    const hosting = (s: any) => s.properties.costs.properties.variable.properties.hosting.properties.per_customer.description;
    expect(hosting(r.de)).toBe('Hosting: pro Kunde und Monat [€/Monat]');
    expect(hosting(r.en)).toBe('Hosting: per customer and month [€/month]');
    expect(hosting(r.es)).toBe('Hosting: por cliente y mes [€/mes]');
    const ai = (s: any) => s.properties.costs.properties.variable.properties.ai.properties.per_user.description;
    expect(ai(r.en)).toBe('AI tokens: per user and month [€/month]');
    // defaults are input values: they stay as the engine uses them
    expect(r.en.properties.pricing.properties.plans.items.properties.name.default).toBe('Standard');
  });

  it('names the presets in the app language; a loaded preset keeps its German example input', async () => {
    const list = await get('/api/calc/presets');
    fullyTranslated(list);
    expect(list.en.map((p: any) => p.key)).toEqual(PRESETS.map((p) => p.key));
    expect(list.en.map((p: any) => p.name).join(' ')).not.toMatch(/[äöüß]|Vorschlag|Modell/);
    for (const p of PRESETS) {
      const one = await get(`/api/calc/presets/${p.key}`);
      expect(one.de.name).toBe(p.name);
      expect(one.en.name).not.toBe(p.name);
      expect(one.es.description).not.toBe(p.description);
      expect(one.en.input).toEqual(one.de.input);
      expect(one.es.input).toEqual(presetInput(p.key));
      fullyTranslated(one);
    }
  });
});

describe('calculate', () => {
  it('answers the default input: headline, waterfall and warnings in the app language, the same numbers', async () => {
    const r = await post('/api/calc/run', { sensitivity: true });
    expect(r.de.headline).toMatch(/^Bei 100 Kunden zu 49 €: Umsatz netto/);
    expect(r.en.headline).toMatch(/^With 100 customers at 49 €: net revenue .*Estimate, not tax advice\.$/);
    expect(r.es.headline).toMatch(/^Con 100 clientes a 49 €: ingresos netos .*Estimación, no asesoramiento fiscal\.$/);
    expect(r.en.disclaimer).toBe('Estimate, not tax advice');
    expect(r.en.focus.waterfall[0]).toMatchObject({ key: 'revenue_gross', label: 'Customer payments (gross)', value: r.de.focus.waterfall[0].value });
    expect(r.es.focus.sensitivity.bars.map((b: any) => b.key)).toEqual(r.de.focus.sensitivity.bars.map((b: any) => b.key));
    expect(r.en.input).toEqual(r.de.input);
    fullyTranslated(r, userTexts(defaultInput()));
  });

  it('covers every branch of the engine for every preset and edge case (full, compact, break-even)', async () => {
    const bodies: { input: CalcInput; body: Record<string, unknown> }[] = [
      ...PRESETS.map((p) => ({ input: presetInput(p.key)!, body: { preset: p.key } })),
      ...Object.values(EDGE).map((e) => ({ input: resolveInput(e), body: { input: e } })),
    ];
    for (const { input, body } of bodies) {
      const keep = userTexts(input);
      fullyTranslated(await post('/api/calc/run', { ...body, sensitivity: true }), keep);
      fullyTranslated(await post('/api/calc/run', { ...body, column: 0 }), keep);
      fullyTranslated(await post('/api/calc/run', { ...body, compact: true, sensitivity: true }), keep);
      fullyTranslated(await post('/api/calc/breakeven', { ...body, target_net_profit_month: 5000 }), keep);
    }
  });

  it('translates every matrix metric and period of the compact answer', async () => {
    for (const metric of ['revenue_gross', 'revenue_net', 'contribution', 'ebit', 'net_profit', 'margin'])
      for (const period of ['month', 'year']) {
        const r = await post('/api/calc/run', { compact: true, metric, period });
        fullyTranslated(r);
        if (metric === 'net_profit' && period === 'month') {
          expect(r.de.matrix.metric).toBe('Nettogewinn (nach Steuern) pro Monat');
          expect(r.en.matrix.metric).toBe('Net profit (after tax) per month');
        }
      }
  });

  it('names the warnings and every tax in the app language', async () => {
    const shares = await post('/api/calc/run', { input: EDGE.shares });
    expect(shares.de.warnings).toHaveLength(4);
    expect(shares.en.warnings[0]).toBe('The customer mix of the plans adds up to 70 % – it is scaled to 100 %.');
    const corp = await post('/api/calc/run', { input: EDGE.corporation });
    expect(corp.en.focus.waterfall.map((s: any) => s.label)).toEqual(expect.arrayContaining(['Corporation tax', 'Trade tax', 'Tax on distribution']));
    const every = await post('/api/calc/run', { input: EDGE.everyCost });
    expect(every.es.focus.waterfall.map((s: any) => s.label)).toEqual(expect.arrayContaining(['Impuesto eclesiástico', 'Recargo de solidaridad']));
    const never = await post('/api/calc/breakeven', { input: EDGE.breakevenNever });
    expect(never.en.headline).toBe('At these prices no customer covers their own costs – there is no break-even. Raise the price or lower the variable costs. Estimate, not tax advice.');
    const one = await post('/api/calc/breakeven', { input: EDGE.breakevenOne });
    expect(one.en.headline).toMatch(/^Break-even before tax from 1 customer \(net revenue 500 € per month/);
    const net = await post('/api/calc/breakeven', { input: EDGE.everyCost });
    expect(net.en.headline).toMatch(/^Break-even before tax from 62 customers, after tax and provision from 79 \(/);
    const compact = await post('/api/calc/run', { input: EDGE.smallBusinessOver25k, compact: true });
    expect(compact.en.assumptions.vat).toBe('Small business (no VAT)');
    expect(compact.es.assumptions.price_basis).toBe('Precios netos (sin IVA)');
    expect(compact.en.assumptions.payment_methods).toEqual(compact.de.assumptions.payment_methods);
  });
});

describe('scenarios', () => {
  it('keeps names and input, translates the key figures and the comparison', async () => {
    const a = await t.api.post('/api/calc/scenarios', { name: 'Mein Plan', note: 'Notiz bleibt', preset: 'gohigh-staffel' }, EN);
    expect(a.status).toBe(200);
    expect(a.data).toMatchObject({ name: 'Mein Plan', note: 'Notiz bleibt' });
    expect(a.data.summary.price).toBe('Current prices');
    expect(a.data.input.pricing.plans[2].name).toBe('Firma');
    const b = (await t.api.post('/api/calc/scenarios', { name: 'Zweiter Plan', input: { customers: { count: 50 } } })).data;
    expect(b.summary.price).toBe('49 €');

    const list = await get('/api/calc/scenarios');
    fullyTranslated(list);
    expect(list.es.find((s: any) => s.id === a.data.id).summary.price).toBe('Precios actuales');
    const one = await get(`/api/calc/scenarios/${a.data.id}`);
    fullyTranslated(one);
    expect(one.en.input).toEqual(one.de.input);
    const patched = await t.api.raw(`/api/calc/scenarios/${b.id}`, { method: 'PATCH', headers: { ...ES, 'content-type': 'application/json', 'x-pghl': '1', cookie: t.api.cookie, 'x-location-id': t.api.location }, body: JSON.stringify({ note: 'neu', input: { pricing: { plans: [{ name: 'Basis', mix: 50 }, { name: 'Pro', mix: 50 }] } } }) });
    expect(await patched.json()).toMatchObject({ name: 'Zweiter Plan', note: 'neu', summary: { price: 'Precios actuales' }, input: { pricing: { plans: [{ name: 'Basis' }, { name: 'Pro' }] } } });

    const cmp = await post('/api/calc/compare', { ids: [a.data.id, b.id] });
    fullyTranslated(cmp);
    expect(cmp.en.scenarios.map((s: any) => s.name)).toEqual(['Mein Plan', 'Zweiter Plan']);
    expect(cmp.en.rows.find((r: any) => r.key === 'net_profit_month').label).toBe('Net profit per month');
    expect(cmp.es.rows.find((r: any) => r.key === 'ltv').label).toBe('Valor del cliente (LTV)');
    expect(cmp.en.scenarios[0].kpis.price).toBe('Current prices');

    const run = await post(`/api/calc/scenarios/${a.data.id}/run`, { compact: true });
    fullyTranslated(run, userTexts(presetInput('gohigh-staffel')!));
    expect(run.en.headline).toMatch(/^With 300 customers: net revenue/);

    // the native app and the CSV stay German
    expect(t.app.services.calc.run(t.api.location, a.data.id, {}).headline).toMatch(/^Bei 300 Kunden:/);
    const csv = await t.api.raw(`/api/calc/scenarios/${a.data.id}/export.csv`, { headers: { ...EN, 'x-pghl': '1', cookie: t.api.cookie, 'x-location-id': t.api.location } });
    expect(await csv.text()).toContain('Kunden;Preis;Umsatz brutto/Monat');
  });

  it('names a scenario saved with an API key as such, in the app language', async () => {
    const key = (await t.api.post('/api/api-keys', { name: 'Rechner' })).data.key;
    const made = await t.api.raw('/api/calc/scenarios', { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${key}`, 'x-location-id': t.api.location }, body: JSON.stringify({ name: 'Per API' }) });
    const sid = ((await made.json()) as { id: string; created_by: string }).id;
    const r = await get(`/api/calc/scenarios/${sid}`);
    expect(r.de.created_by).toBe('API-Schlüssel');
    expect(r.en.created_by).toBe('API key');
    expect(r.es.created_by).toBe('Clave de API');
  });
});

describe('dictionary', () => {
  const de = defaultInput();
  const d = detailOf(de, de.customers.count);

  it('keeps the German engine output as it was (numbers and words)', () => {
    expect(eur(12.5)).toBe('12,50 €');
    expect(eur(1200)).toBe('1.200 €');
    expect(money(1234.5)).toBe('1.235 €');
    expect(money(null)).toBe('–');
    expect(formatKpi(12.5, 'eur')).toBe('12,5 €');
    expect(formatKpi(14, 'months')).toBe('14 Monate');
    expect(headline(de, d, 'de-DE')).toBe(headline(de, d));
    expect(run(de).columns.map((c) => c.label)).toEqual(['29 €', '49 €', '79 €', '99 €', '149 €']);
  });

  it('gives the web app numbers in its own format that the dictionary still recognises', () => {
    const en = makeTranslator({ ...CALC_TEXTS.en });
    expect(eur(12.5, 'en-GB')).toBe('€12.50');
    expect(money(1234.5, 0, 'en-GB')).toBe('€1,235');
    expect(en(headline(de, d, 'en-GB'))).toMatch(/^With 100 customers at €49: net revenue €4,900\/month \(€58,800\/year\)/);
    expect(en(formatKpi(14.5, 'months', 'en-GB'))).toBe('14.5 months');
    const unit = run(resolveInput(EDGE.factorUnit), { locale: 'en-GB' });
    expect(unit.columns.map((c) => en(c.label))).toEqual(['60 % (€6/unit)', '80 % (€8/unit)', '100 % (€10/unit)', '125 % (€12.50/unit)', '150 % (€15/unit)']);
    const es = makeTranslator({ ...CALC_TEXTS.es });
    expect(run(resolveInput(EDGE.factorSetup), { locale: 'es-ES' }).columns.map((c) => es(c.label))[3]).toBe('125 % (625 € único)');
  });

  it('turns every example text of the presets into the app language (web app, on load)', () => {
    const SAME = new Set(['Solo', 'Team', 'Premium', 'PayPal', 'HyperLevel Cloud', 'Standard']);
    const texts = new Set<string>();
    for (const i of [defaultInput(), ...PRESETS.map((p) => presetInput(p.key)!)]) {
      i.pricing.plans.forEach((p) => [p.name, p.note].filter(Boolean).forEach((s) => texts.add(s)));
      i.pricing.addons.forEach((a) => texts.add(a.name));
      i.costs.variable.payment.methods.forEach((m) => texts.add(m.label));
    }
    for (const lang of ['en', 'es'] as const) {
      const tr = makeTranslator({ ...CALC_PRESET_TEXTS[lang] });
      const missing = [...texts].filter((s) => tr(s) === s && !SAME.has(s));
      expect(missing).toEqual([]);
    }
    expect(makeTranslator({ ...CALC_PRESET_TEXTS.es })('Standard')).toBe('Estándar');
  });

  it('agrees with the web catalogs where both name the same text', () => {
    for (const [lang, web] of [['en', EN_WEB], ['es', ES_WEB]] as const) {
      const differ = Object.entries(CALC_TEXTS[lang]).filter(([k, v]) => k in web && (web as Record<string, string>)[k] !== v);
      expect(differ).toEqual([]);
    }
  });

  it('leaves unknown texts (names people typed) as they are', () => {
    expect(dataText('Mein Tarif', 'en', CALC_TEXTS)).toBe('Mein Tarif');
    expect(dataText('Schätzung, keine Steuerberatung', null, CALC_TEXTS)).toBe('Schätzung, keine Steuerberatung');
  });
});
