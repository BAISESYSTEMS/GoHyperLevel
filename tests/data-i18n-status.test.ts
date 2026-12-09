import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { dataText } from '../server/i18n/data.js';
import { AI_PROBLEM_TEXTS, STATUS_TEXTS } from '../server/i18n/data/status.js';
import { SEPA_TEXTS } from '../server/i18n/data/status-sepa.js';
import { startTestApp } from './helpers.js';

/**
 * Status lines and labels the server sends to several screens (telephony setup, voices, payment methods, invoice ranges
 * and tax treatments, record types, lead-scoring events, SEPA readiness, the AI notice) in the web app's language
 * (header x-pghl-lang); German for every other client. Ids, keys and stored values stay as they are.
 */
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };

let t: Awaited<ReturnType<typeof startTestApp>>;
beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
});
afterAll(() => t.close());

const three = async (path: string) => {
  const [de, en, es] = await Promise.all([t.api.get(path), t.api.get(path, EN), t.api.get(path, ES)]);
  expect([de.status, en.status, es.status]).toEqual([200, 200, 200]);
  return { de: de.data, en: en.data, es: es.data };
};

describe('telephony', () => {
  it('names what is missing in the app language, Twilio terms unchanged', async () => {
    const { de, en, es } = await three('/api/calls/status');
    expect(de.missing).toEqual(['Account SID', 'Auth Token', 'Twilio-Nummer', 'Weiterleitungsnummer (dein Handy)']);
    expect(en.missing).toEqual(['Account SID', 'Auth Token', 'Twilio number', 'Forwarding number (your mobile)']);
    expect(es.missing).toEqual(['Account SID', 'Auth Token', 'Número de Twilio', 'Número de desvío (tu móvil)']);
    expect({ ...en, missing: de.missing }).toEqual(de);
  });

  it('translates the settings page list but keeps the spoken German defaults', async () => {
    const { de, en, es } = await three('/api/telephony/settings');
    expect(en.missing).toContain('Twilio number');
    expect(es.missing).toContain('Número de Twilio');
    expect(en.default_greeting).toBe(de.default_greeting);
    expect(es.default_record_notice).toBe(de.default_record_notice);
    expect({ ...es, missing: de.missing }).toEqual(de);
  });

  it('translates the browser phone list and the voice names, with the same ids', async () => {
    const phone = await three('/api/phone/settings');
    expect(phone.de.missing).toContain('Twilio-Nummer');
    expect(phone.en.missing).toContain('Twilio number');
    expect(phone.en.missing).toContain('TwiML App SID');
    const v = await three('/api/voice-ai/settings');
    const ids = (r: any) => r.voices.map((x: any) => x.id);
    expect(ids(v.en)).toEqual(ids(v.de));
    expect(ids(v.es)).toEqual(ids(v.de));
    expect(v.de.voices[0].label).toBe('Vicki – weiblich (Amazon Polly, neural)');
    expect(v.en.voices[0].label).toBe('Vicki – female (Amazon Polly, neural)');
    expect(v.es.voices[1].label).toBe('Daniel – voz masculina (Amazon Polly, neural)');
    expect(v.en.voices.map((x: any) => x.label).join(' ')).not.toMatch(/männlich|weiblich/);
  });
});

describe('the AI notice (ai_problem), translated once for every screen', () => {
  it('reaches the voice agent settings in the app language', async () => {
    const { de, en, es } = await three('/api/voice-ai/settings');
    expect(typeof de.ai_problem).toBe('string');
    expect(en.ai_problem).toBe(dataText(de.ai_problem, 'en', AI_PROBLEM_TEXTS));
    expect(es.ai_problem).toBe(dataText(de.ai_problem, 'es', AI_PROBLEM_TEXTS));
    expect(en.ai_problem).not.toBe(de.ai_problem);
  });

  it('knows every reason aiReady and its callers give', () => {
    expect(dataText('Der KI-Assistent ist aus.', 'en', AI_PROBLEM_TEXTS)).toBe('The AI assistant is off.');
    expect(dataText('Der KI-Assistent ist aus.', 'es', AI_PROBLEM_TEXTS)).toBe('El asistente de IA está desactivado.');
    expect(dataText('Kein OpenAI-API-Schlüssel hinterlegt.', 'en', AI_PROBLEM_TEXTS)).toBe('No OpenAI API key added.');
    const limit = 'Monatslimit des KI-Assistenten erreicht (10,00 von 10,00 US-Dollar). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.';
    expect(dataText(limit, 'en', AI_PROBLEM_TEXTS)).toBe('The AI assistant’s monthly limit has been reached (10,00 of 10,00 US dollars). You can raise the limit under Settings → AI assistant.');
    expect(dataText('Die KI ist nicht eingerichtet.', 'es', AI_PROBLEM_TEXTS)).toBe('La IA no está configurada.');
    expect(dataText('Der KI-Assistent ist aus.', null, AI_PROBLEM_TEXTS)).toBe('Der KI-Assistent ist aus.');
  });
});

describe('billing and payments', () => {
  it('translates range labels and tax treatments, keeps the invoice note German', async () => {
    const { de, en, es } = await three('/api/invoice-settings');
    expect(de.ranges.invoice.label).toBe('Rechnungen');
    expect(en.ranges.invoice.label).toBe('Invoices');
    expect(es.ranges.invoice.label).toBe('Facturas');
    const rc = (r: any) => r.tax_modes.find((m: any) => m.key === 'reverse_charge');
    expect(rc(de).label).toBe('Reverse Charge (Steuerschuldner ist der Empfänger)');
    expect(rc(en).label).toBe('Reverse charge (the recipient owes the VAT)');
    expect(rc(es).label).toBe('Inversión del sujeto pasivo (el destinatario debe el IVA)');
    expect(rc(en).note).toBe(rc(de).note);
    expect(en.tax_modes.map((m: any) => m.key)).toEqual(de.tax_modes.map((m: any) => m.key));
    expect(en.units).toEqual(de.units);
    expect(en.settings).toEqual(de.settings);
  });

  it('translates payment method names, ids unchanged', async () => {
    const { de, en, es } = await three('/api/pay/providers');
    expect(en.mollie_methods.map((m: any) => m.id)).toEqual(de.mollie_methods.map((m: any) => m.id));
    const label = (r: any, id: string) => r.mollie_methods.find((m: any) => m.id === id).label;
    expect(label(de, 'banktransfer')).toBe('SEPA-Überweisung');
    expect(label(en, 'banktransfer')).toBe('SEPA bank transfer');
    expect(label(es, 'paypal')).toBe('PayPal (a través de Mollie)');
    const stripe = (r: any) => r.providers.find((p: any) => p.id === 'stripe');
    expect(stripe(de).methods).toEqual(['Karte', 'SEPA-Lastschrift', 'Apple Pay', 'Google Pay']);
    expect(stripe(en).methods).toEqual(['Card', 'SEPA direct debit', 'Apple Pay', 'Google Pay']);
    expect(stripe(es).methods).toEqual(['Tarjeta', 'Adeudo directo SEPA', 'Apple Pay', 'Google Pay']);
    expect(en.providers.map((p: any) => [p.id, p.label])).toEqual(de.providers.map((p: any) => [p.id, p.label]));
  });
});

describe('record types and lead scoring', () => {
  it('names the built-in record types in the app language', async () => {
    const { de, en, es } = await three('/api/associations/types');
    const of = (r: any[], type: string) => r.find((x) => x.type === type);
    expect(of(de, 'contact')).toMatchObject({ label: 'Kontakt', plural: 'Kontakte' });
    expect(of(en, 'contact')).toMatchObject({ label: 'Contact', plural: 'Contacts' });
    expect(of(es, 'contact')).toMatchObject({ label: 'Contacto', plural: 'Contactos' });
    expect(of(es, 'task')).toMatchObject({ label: 'Tarea', plural: 'Tareas' });
    expect(en.map((x: any) => x.type)).toEqual(de.map((x: any) => x.type));
  });

  it('translates the event names, keys unchanged', async () => {
    const { de, en, es } = await three('/api/lead-scoring/meta');
    expect(Object.keys(en.events)).toEqual(Object.keys(de.events));
    expect(de.events['email.opened']).toBe('E-Mail geöffnet');
    expect(en.events['email.opened']).toBe('Email opened');
    expect(es.events['call.completed']).toBe('Llamada completada');
    expect(Object.values(en.events).filter((v) => /[äöüß]/.test(String(v)))).toEqual([]);
    expect(en.ops).toEqual(de.ops);
  });
});

describe('SEPA', () => {
  it('gives the readiness reasons in the app language', async () => {
    const { de, en, es } = await three('/api/sepa/overview');
    expect(de.ready).toBe(false);
    expect(de.problems).toContain('Gläubiger-ID fehlt (SEPA → Einstellungen)');
    expect(en.problems).toContain('Creditor ID missing (SEPA → Settings)');
    expect(es.problems).toContain('Falta el identificador de acreedor (SEPA → Configuración)');
    expect(en.problems).toHaveLength(de.problems.length);
    expect({ ...en, problems: de.problems }).toEqual(de);
  });

  it('translates the return codes and the errors of a run preview', async () => {
    const s = await three('/api/sepa/settings');
    expect(Object.keys(s.en.return_codes)).toEqual(Object.keys(s.de.return_codes));
    expect(s.de.return_codes.AM04).toEqual({ label: 'Keine ausreichende Deckung' });
    expect(s.en.return_codes.AM04).toEqual({ label: 'Insufficient funds' });
    expect(s.es.return_codes.AC04).toEqual({ label: 'Cuenta cancelada', mandate: 'revoke' });
    const pv = async (h?: Record<string, string>) => (await t.api.post('/api/sepa/runs/preview', { invoice_ids: [] }, h)).data;
    const [de, en, es] = [await pv(), await pv(EN), await pv(ES)];
    expect(de.errors).toContain('Bitte mindestens eine Rechnung wählen');
    expect(en.errors).toContain('Please select at least one invoice');
    expect(es.errors).toContain('Selecciona al menos una factura');
    expect(en.date).toBe(de.date);
  });

  it('knows the labels and the patterns with values', () => {
    expect(dataText('Wartet auf Unterschrift', 'en', SEPA_TEXTS)).toBe('Awaiting signature');
    expect(dataText('Empfänger-Konto: IBAN fehlt', 'en', SEPA_TEXTS)).toBe('Payee account: IBAN missing');
    expect(dataText('Empfänger-Konto: Konten aus US nehmen nicht am SEPA-Lastschriftverfahren teil', 'es', SEPA_TEXTS)).toBe('Cuenta del beneficiario: Las cuentas de US no participan en el adeudo directo SEPA');
    expect(dataText('Lastschriften gibt es nur in Euro (Rechnung in USD)', 'en', SEPA_TEXTS)).toBe('Direct debits are only possible in euros (invoice in USD)');
    expect(dataText('Rechnung RE-1001: Mandat ohne Datum der Unterschrift', 'es', SEPA_TEXTS)).toBe('Factura RE-1001: Mandato sin fecha de firma');
    // a value left in German keeps the whole text German
    expect(dataText('Ohne E-Mail-Adresse, Vorabankündigung bitte selbst zustellen: Jörg Müller', 'en', SEPA_TEXTS)).toBe('Ohne E-Mail-Adresse, Vorabankündigung bitte selbst zustellen: Jörg Müller');
  });
});

describe('the status dictionaries', () => {
  it('have the same keys in English and Spanish, none empty', () => {
    for (const d of [STATUS_TEXTS, AI_PROBLEM_TEXTS, SEPA_TEXTS]) {
      expect(Object.keys(d.es)).toEqual(Object.keys(d.en));
      expect(Object.entries(d.en).filter(([, v]) => !v.trim())).toEqual([]);
      expect(Object.entries(d.es).filter(([, v]) => !v.trim())).toEqual([]);
    }
  });
});
