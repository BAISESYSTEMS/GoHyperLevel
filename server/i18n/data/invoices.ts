import { dataText, localizeErrors, type DataDict, type DataLang } from '../data.js';

/**
 * The integrity check of a finalised invoice ("Prüfsumme prüfen" on the invoice; verifyInvoice in
 * server/services/invoice-flow.ts): what was compared and what the comparison found. The rules of the e-invoice check are
 * messages and live in errors-en.ts and errors-es.ts. Keys: the German texts in that file; see server/i18n/data.ts.
 */
export const INVOICE_CHECK_TEXTS: DataDict = {
  name: 'INVOICE_CHECK_TEXTS',
  values: 'data',
  en: {
    Entwurf: 'Draft',
    'Noch nicht festgeschrieben – es gibt nichts zu prüfen': 'Not finalised yet; there is nothing to check',
    'Momentaufnahme vorhanden': 'Snapshot exists',
    'Die Rechnung wurde festgeschrieben, aber ihre Momentaufnahme fehlt': 'The invoice was finalised, but its snapshot is missing',
    'SHA-256 der Momentaufnahme': 'SHA-256 of the snapshot',
    'Die Prüfsumme stimmt nicht mit der gespeicherten überein': 'The checksum does not match the stored one',
    Nummer: 'Number',
    'Momentaufnahme {v0}, Rechnung {v1}': 'Snapshot {v0}, invoice {v1}',
    Positionen: 'Line items',
    Beträge: 'Amounts',
    Rechnungsdatum: 'Invoice date',
    Währung: 'Currency',
    Steuerbehandlung: 'Tax treatment',
  },
  es: {
    Entwurf: 'Borrador',
    'Noch nicht festgeschrieben – es gibt nichts zu prüfen': 'Aún sin finalizar; no hay nada que comprobar',
    'Momentaufnahme vorhanden': 'Existe la instantánea',
    'Die Rechnung wurde festgeschrieben, aber ihre Momentaufnahme fehlt': 'La factura se finalizó, pero falta su instantánea',
    'SHA-256 der Momentaufnahme': 'SHA-256 de la instantánea',
    'Die Prüfsumme stimmt nicht mit der gespeicherten überein': 'La suma de verificación no coincide con la guardada',
    Nummer: 'Número',
    'Momentaufnahme {v0}, Rechnung {v1}': 'Instantánea {v0}, factura {v1}',
    Positionen: 'Líneas',
    Beträge: 'Importes',
    Rechnungsdatum: 'Fecha de factura',
    Währung: 'Moneda',
    Steuerbehandlung: 'Tratamiento fiscal',
  },
};

/**
 * A quote from a deal (deals → quotes; server/services/quote-engine.ts): what is due when the customer accepts, and the hint
 * that a newer version replaced it. What is printed on documents and what the customer sees stays German.
 */
export const QUOTE_TEXTS: DataDict = {
  name: 'QUOTE_TEXTS',
  en: {
    Gesamtbetrag: 'total amount',
    Anzahlung: 'deposit',
    'Anzahlung {v0} %': 'deposit of {v0}%',
    'Ersetzt durch Version {v0}': 'Replaced by version {v0}',
  },
  es: {
    Gesamtbetrag: 'importe total',
    Anzahlung: 'anticipo',
    'Anzahlung {v0} %': 'anticipo del {v0} %',
    'Ersetzt durch Version {v0}': 'Sustituido por la versión {v0}',
  },
};

/** A note is stored with this many characters at most (services/quote-engine.ts). */
const NOTE_MAX = 300;

/**
 * The hint on a quote: why the invoice could not be created or sent after the customer accepted (a message of the app), the
 * version that replaced it, or the reason somebody typed for withdrawing it (which stays). A list of reasons that was cut off
 * when it was stored ends with its last whole part.
 */
function noteText(status: string, note: string, lang: DataLang): string {
  if (status === 'void') return dataText(note, lang, QUOTE_TEXTS);
  const cut = note.length >= NOTE_MAX ? note.lastIndexOf(' · ') : -1;
  const say = (text: string) => localizeErrors({ error: text }, lang).error;
  return cut > 0 ? `${say(note.slice(0, cut))} · …` : say(note);
}

/** A quote for the web app: the hint and the name of what is due in the app's language. */
export function localizeQuote<T extends { status: string; note: string; due_on_accept: { label: string } | null }>(q: T, lang: DataLang | null): T {
  if (!lang) return q;
  const due = q.due_on_accept;
  const label = due && dataText(due.label, lang, QUOTE_TEXTS);
  return {
    ...q,
    note: noteText(q.status, q.note, lang),
    // "Anzahlung 33,33 %": English writes the decimal point
    due_on_accept: due && { ...due, label: lang === 'en' ? label!.replace(/(\d),(\d)/, '$1.$2') : label! },
  };
}
