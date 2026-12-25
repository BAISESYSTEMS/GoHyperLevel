import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { errorText } from '../server/i18n/errors-en.js';
import { errorTextOf } from '../server/i18n/errors.js';
import { ciiXml } from '../server/services/einvoice-cii.js';
import { buildEInvoice, type DocSnapshot } from '../server/services/einvoice-model.js';
import { ublXml } from '../server/services/einvoice-ubl.js';
import { validateEInvoice } from '../server/services/einvoice-validate.js';
import { negateItems } from '../server/services/invoice-model.js';
import { startTestApp } from './helpers.js';
import { germanWords } from './i18n-german.js';
import { BUYER, ITEMS, doc } from './invoice-fixtures.js';

/**
 * The rules of the e-invoice check ("Regelverstöße" on the invoice) and the integrity check of a finalised invoice, in the
 * web app's language (header x-pghl-lang). The rule ids and the numbers of the fields (BT-…, BG-…) stay as they are.
 */
const errorTextEs = errorTextOf('es')!;
vi.setConfig({ hookTimeout: 60_000, testTimeout: 60_000 });
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };

const both = (d: DocSnapshot) => {
  const { einvoice } = buildEInvoice(d);
  return [ciiXml(einvoice), ublXml(einvoice)];
};
const DOCS = [
  doc({ supply_from: '2026-09-01', supply_to: '2026-09-30', skonto: { percent: 2, days: 10 }, buyer: { ...BUYER, vat_id: 'ATU12345678' } }),
  doc({ kind: 'credit_note', credit_type: 'storno', number: 'ST-2026-0001', items: negateItems(ITEMS), ref: { id: 'o', number: 'RE-2026-0001', issued_at: '2026-10-05T10:00:00Z' } }),
  doc({ tax_mode: 'tax_free', tax_note: 'Steuerfrei', items: [{ name: 'Kurs', qty: 1, price_cents: 1000, tax_rate: 0 }] }),
];

/** Every message the check gives when a file is broken in one place: message → rule. */
function brokenFiles(): Map<string, string> {
  const seen = new Map<string, string>();
  const take = (xml: string) => {
    for (const profile of ['xrechnung', 'en16931'] as const) {
      const r = validateEInvoice(xml, { profile });
      for (const f of [...r.errors, ...r.warnings]) if (!seen.has(f.message)) seen.set(f.message, f.rule);
    }
  };
  for (const xml of DOCS.flatMap(both)) {
    const category = (c: string) => xml.replace(/<ram:CategoryCode>\w+</g, `<ram:CategoryCode>${c}<`).replace(/(<cac:(?:ClassifiedTaxCategory|TaxCategory)>\s*<cbc:ID>)\w+</g, `$1${c}<`);
    for (const x of [xml, ...['S', 'AE', 'K', 'G', 'E', 'X', ''].map(category)]) {
      take(x);
      // each value emptied, or replaced by something it must not be
      for (const m of x.matchAll(/>([^<>]*[^<>\s][^<>]*)</g)) for (const v of ['', 'x#SKONTO#', '\n#SKONTO#TAGE=zehn#\n', '-1.234', '2026-02-31', '0']) take(x.slice(0, m.index! + 1) + v + x.slice(m.index! + 1 + m[1].length));
      // each element left out
      for (const tag of new Set([...x.matchAll(/<((?:ram|cac|cbc):\w+)[\s>]/g)].map((m) => m[1]))) take(x.replace(new RegExp(`<${tag}[\\s>][\\s\\S]*?</${tag}>`, 'g'), ''));
    }
  }
  for (const xml of ['kein XML', '<html/>', '<Invoice/>', '<CreditNote/>', '<CrossIndustryInvoice/>', '<a>'.repeat(300)]) take(xml);
  return seen;
}

describe('the rules of the e-invoice check', () => {
  const seen = brokenFiles();

  it('breaking the files triggers every rule the check knows', () => {
    const source = readFileSync(new URL('../server/services/einvoice-validate.ts', import.meta.url), 'utf8');
    const known = new Set([...source.matchAll(/'((?:BR|PEPPOL|XML|EN)(?:-[A-Z0-9]+)*)'/g)].map((m) => m[1]));
    const hit = new Set(seen.values());
    expect(known.size).toBeGreaterThan(50);
    expect([...known].filter((r) => !hit.has(r))).toEqual([]);
  });

  it('every message has an English and a Spanish text (a new rule needs its two lines)', () => {
    for (const [de, rule] of seen) {
      for (const [lang, text] of [['en', errorText(de)], ['es', errorTextEs(de)]] as const) {
        expect(text, `${rule} (${lang}): ${de}`).not.toBe(de);
        expect(germanWords(text, ['Leitweg-ID']), `${rule} (${lang}): ${text}`).toEqual([]);
        // the numbers of the fields are the same
        expect(text.match(/B[TG]-\d+/g) ?? [], text).toEqual(de.match(/B[TG]-\d+/g) ?? []);
      }
    }
  });

  it('keeps values, amounts and the rule ids in front', () => {
    expect(errorText('Position 2: Menge × Preis (20.00) ergibt nicht den Positionsbetrag (19.00)')).toBe('Line item 2: quantity × price (20.00) does not equal the line amount (19.00)');
    expect(errorTextEs('Verkäufer: Ländercode „Deutschland“ ist kein ISO-3166-Code')).toBe('Vendedor: el código de país «Deutschland» no es un código ISO 3166');
    const refused = 'Die XRechnung besteht die Prüfung nicht: BR-DE-15: Käuferreferenz (BT-10: Leitweg-ID oder Kundenreferenz) fehlt · BR-26: Position 1: Nettopreis (BT-146) fehlt';
    expect(errorText(refused)).toBe('The XRechnung does not pass the check: BR-DE-15: The buyer reference (BT-10: Leitweg-ID or customer reference) is missing · BR-26: Line item 1: the net price (BT-146) is missing');
    expect(errorTextEs(refused)).toBe('La XRechnung no supera la validación: BR-DE-15: Falta la referencia del comprador (BT-10: Leitweg-ID o referencia del cliente) · BR-26: Línea 1: falta el precio neto (BT-146)');
  });
});

describe('on the invoice', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  let contact = '';
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
    contact = (await t.api.post('/api/contacts', { email: 'kunde@kunde.example', first_name: 'Max', last_name: 'Kunde' })).data.id;
  });
  afterAll(() => t.close());
  const draft = async () => (await t.api.post('/api/invoices', { contact_id: contact, items: [{ name: 'Beratung', qty: 1, price_cents: 10000, tax_rate: 19 }] })).data;
  const three = async (path: string) => {
    const [de, en, es] = await Promise.all([t.api.get(path), t.api.get(path, EN), t.api.get(path, ES)]);
    expect([de.status, en.status, es.status]).toEqual([200, 200, 200]);
    return { de: de.data, en: en.data, es: es.data };
  };

  it('shows what is missing and the broken rules in the app language, German for every other client', async () => {
    const { de, en, es } = await three(`/api/invoices/${(await draft()).id}/einvoice/check`);
    expect(de.errors).toContainEqual({ rule: 'BR-DE-3', message: 'Verkäufer: Ort fehlt' });
    expect(en.errors).toContainEqual({ rule: 'BR-DE-3', message: 'Seller: the city is missing' });
    expect(es.errors).toContainEqual({ rule: 'BR-DE-3', message: 'Vendedor: falta la localidad' });
    expect(de.problems.length).toBeGreaterThan(0);
    for (const r of [en, es]) {
      expect(r.errors.map((e: any) => e.rule)).toEqual(de.errors.map((e: any) => e.rule));
      expect([...r.problems, ...r.errors.map((e: any) => e.message)].flatMap((x) => germanWords(x, ['Leitweg-ID']))).toEqual([]);
    }
  });

  it('names what the integrity check compared', async () => {
    const inv = await draft();
    const open = await three(`/api/invoices/${inv.id}/verify`);
    expect(open.de.checks).toEqual([{ name: 'Entwurf', ok: true, detail: 'Noch nicht festgeschrieben – es gibt nichts zu prüfen' }]);
    expect(open.en.checks).toEqual([{ name: 'Draft', ok: true, detail: 'Not finalised yet; there is nothing to check' }]);
    expect(open.es.checks[0].name).toBe('Borrador');
    await t.api.put('/api/invoice-settings', { street: 'Musterstraße 1', postal_code: '10115', city: 'Berlin', tax_number: '37/123/45678' });
    expect((await t.api.post(`/api/invoices/${inv.id}/finalise`)).status).toBe(200);
    const done = await three(`/api/invoices/${inv.id}/verify`);
    expect(done.de).toMatchObject({ ok: true, final: true });
    expect(done.de.checks.map((c: any) => c.name)).toContain('Beträge');
    expect(done.en.checks.map((c: any) => c.name)).toEqual(['SHA-256 of the snapshot', 'Number', 'Line items', 'Amounts', 'Invoice date', 'Currency', 'Tax treatment']);
    expect(done.es.checks.map((c: any) => c.name)).toEqual(['SHA-256 de la instantánea', 'Número', 'Líneas', 'Importes', 'Fecha de factura', 'Moneda', 'Tratamiento fiscal']);
    // the values compared (hash, number, amount) are the same
    expect(done.en.checks.map((c: any) => [c.ok, c.detail])).toEqual(done.de.checks.map((c: any) => [c.ok, c.detail]));
  });
});
