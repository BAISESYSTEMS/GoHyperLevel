import { dataText, type DataDict, type DataLang, type Gap } from './data.js';
import { ACTIVITY_TEXTS } from './data/activities.js';
import * as W from './data/activity-words.js';
import { SEPA_TEXTS } from './data/status-sepa.js';
import { dateText, messageText } from './stored.js';

const words = (dict: DataDict): Gap => (value, lang) => dataText(value, lang, dict);

/** Words joined with commas. A name inside one can hold a comma too, so the shortest run of parts that is a known text counts as one. */
const list = (dict: DataDict): Gap => (value, lang) => {
  const parts = value.split(', ');
  const out: string[] = [];
  while (parts.length) {
    const end = parts.findIndex((_, i) => {
      const run = parts.slice(0, i + 1).join(', ');
      return dataText(run, lang, dict) !== run;
    });
    out.push(dataText(parts.splice(0, Math.max(end, 0) + 1).join(', '), lang, dict));
  }
  return out.join(', ');
};

const source = words(W.SOURCE_WORDS);
const channel = words(W.CHANNEL_WORDS);
const purposes = list(W.PURPOSE_WORDS);
const proof = words(W.PROOF_WORDS);
const importStatus = words(W.IMPORT_STATUS_WORDS);
const access = words(W.ACCESS_WORDS);
const accessSteps = list(W.ACCESS_WORDS);
const plan = words(W.PLAN_WORDS);
const way = words(W.WAY_WORDS);
const dunningLevel = words(W.DUNNING_WORDS);
const calendar = words(W.CALENDAR_WORDS);
const goal = words(W.GOAL_WORDS);
const outcome = words(W.OUTCOME_WORDS);
const disposition = words(W.DISPOSITION_WORDS);
const cloud = words(W.CLOUD_WORDS);
const field = words(W.FIELD_WORDS);
const lostReason = words(W.LOST_WORDS);
const invoice = words(W.INVOICE_WORDS);
const sepa = words(SEPA_TEXTS);
const mandateEnd = words({ ...W.MANDATE_WORDS, gaps: { 'Rücklastschrift {v0}: {v1}': { 1: sepa } } });
const handoff = words({ ...W.HANDOFF_WORDS, gaps: { 'KI nicht verfügbar: {v0}': { 0: messageText }, 'KI-Antwort unbrauchbar ({v0})': { 0: messageText } } });

/** "Alle 2 Wochen (Mo, Do), 10×, bis 31.12.2026" */
const RHYTHM: DataDict = { ...W.RHYTHM_WORDS, gaps: { 'bis {v0}': { 0: dateText } } };
const rhythm: Gap = (value, lang) => value.split(/(, | \(|\))/).map((part) => dataText(part, lang, RHYTHM)).join('');

/** No AI wrote a summary of the call: "Termin gebucht. Nachricht: …" (modules/voice-ai.ts). One the AI wrote stays as it is. */
const SUMMARY: DataDict = { ...W.SUMMARY_WORDS, gaps: { '{v0}. Nachricht: {v1}': { 0: outcome }, '{v0}. Anliegen: {v1}': { 0: outcome }, '{v0}.': { 0: outcome } } };
const summary: Gap = (value, lang) => (Object.hasOwn(SUMMARY.en, value) || Object.hasOwn(W.OUTCOME_WORDS.en, value.split('.')[0]) ? dataText(value, lang, SUMMARY) : value);

/** The gaps with a word of the server in them. Every other one is data: a name, an amount, what somebody typed. */
const GAPS: NonNullable<DataDict['gaps']> = {
  'Kontakt angelegt ({v0})': { 0: source },
  'Abweichende E-Mail-Adresse aus „{v0}“ nicht übernommen (unbestätigt): {v1}': { 0: source },
  'Abweichende Telefonnummer aus „{v0}“ nicht übernommen (unbestätigt): {v1}': { 0: source },
  '{v0}-Nachricht nicht zugestellt: {v1}': { 1: messageText },
  'Power-Dialer: {v0}': { 0: disposition },
  'Power-Dialer: {v0} – {v1}': { 0: disposition },
  'KI-Telefonagent · {v0}: {v1}': { 0: outcome, 1: summary },
  'KI-Anruf: {v0} – {v1}': { 0: outcome, 1: summary },
  'KI-Anruf gestartet ({v0}) von {v1}': { 0: goal },
  'KI-Anruf nicht gestartet: {v0}': { 0: messageText },
  'KI-Anruf ({v0}): Mailbox': { 0: goal },
  'KI-Anruf ({v0}): Mailbox – {v1}': { 0: goal, 1: messageText },
  'KI-Anruf ({v0}): Nicht erreicht': { 0: goal },
  'KI-Anruf ({v0}): Nicht erreicht – {v1}': { 0: goal, 1: messageText },
  'KI-Assistent hat an das Team übergeben: {v0}': { 0: handoff },
  'KI-Assistent hat Kontaktdaten ergänzt: {v0}': { 0: list(W.FIELD_WORDS) },
  'KI-Assistent hat im Website-Chat einen Termin gebucht: {v0}': { 0: calendar },
  'Termin über die Termin-Auswahl im Website-Chat gebucht: {v0}': { 0: calendar },
  'KI-Agent hat einen Termin gebucht: {v0}': { 0: calendar },
  'KI hat einen Termin gebucht: {v0}': { 0: calendar },
  'Termin gebucht: {v0}': { 0: dateText },
  'Termin verschoben: {v0}': { 0: dateText },
  'Termin in {v0} verschoben: {v1}': { 1: dateText },
  'Terminserie gebucht: {v0}, ab {v1}': { 0: rhythm, 1: dateText },
  'Terminserie geändert: {v0} um {v1}': { 0: rhythm },
  '„{v0}“ ist jetzt {v1} (Grund: {v2})': { 2: lostReason },
  'Rechnung {v0} bezahlt ({v1}) – {v2}': { 2: way },
  'Gekauft: {v0} ({v1}) über {v2}': { 2: way },
  'Gekauft: Produkt ({v0}) über {v1}': { 1: way },
  'Bestellung {v0} bezahlt ({v1}, {v2})': { 2: way },
  '{v0} zu Rechnung {v1} gesendet (Forderung {v2}, fällig bis {v3})': { 0: dunningLevel, 3: dateText },
  'Zugang pausiert (Zahlung für „{v0}“ fehlgeschlagen): {v1}': { 1: accessSteps },
  'Ratenzahlung {v0}: Stripe hat {v1} eingezogen, obwohl alle {v2} Raten bezahlt sind – {v3} nicht als Rate gebucht, bitte erstatten': { 0: plan },
  'Ratenzahlung {v0}: Stripe hat {v1} eingezogen, die Rate beträgt {v2} – {v3} nicht als Rate gebucht, bitte erstatten': { 0: plan },
  'Ratenzahlung abgeschlossen: {v0} ({v1})': { 0: plan },
  'Zugang fortgesetzt ({v0})': { 0: access },
  'Zugang fortgesetzt ({v0}): {v1}': { 0: access, 1: accessSteps },
  'Zugang pausiert ({v0})': { 0: access },
  'Zugang pausiert ({v0}): {v1}': { 0: access, 1: accessSteps },
  'Zugang entzogen ({v0})': { 0: access },
  'Zugang entzogen ({v0}): {v1}': { 0: access, 1: accessSteps },
  'SEPA-Mandat {v0} erfasst ({v1}, wiederkehrend)': { 1: sepa },
  'SEPA-Mandat {v0} erfasst ({v1}, einmalig)': { 1: sepa },
  'SEPA-Mandat {v0} widerrufen: {v1}': { 1: mandateEnd },
  'SEPA-Mandat {v0} gesperrt: {v1}': { 1: mandateEnd },
  'SEPA-Lastschrift über {v0} eingereicht ({v1}, fällig {v2})': { 2: dateText },
  'SEPA-Lastschrift über {v0} eingereicht (Rechnung {v1}, fällig {v2})': { 2: dateText },
  'Rücklastschrift {v0}: {v1} – Rechnung {v2} ist wieder offen': { 1: sepa },
  'Kurszugang „{v0}“ erhalten ({v1})': { 1: access },
  'Kurszugang „{v0}“ wieder freigeschaltet ({v1})': { 1: access },
  'Kurszugang „{v0}“ entzogen ({v1})': { 1: access },
  'Für Webinar „{v0}“ angemeldet ({v1})': { 1: dateText },
  'Einwilligung angefragt (Double-Opt-in): {v0} · {v1} – {v2}': { 0: channel, 1: purposes, 2: proof },
  'Einwilligung erteilt: {v0} · {v1} – {v2}': { 0: channel, 1: purposes, 2: proof },
  'Einwilligung widerrufen: {v0} · {v1} – {v2}': { 0: channel, 1: purposes, 2: proof },
  'Einwilligung bestätigt (Double-Opt-in): {v0} · {v1}': { 0: channel, 1: purposes },
  'Erinnerung an die Bestätigung gesendet ({v0} · {v1})': { 0: channel, 1: purposes },
  'Bestätigung abgelaufen ({v0} · {v1}) – keine Werbung ohne neue Einwilligung': { 0: channel, 1: purposes },
  'Einwilligung aus {v0} übernommen: {v1}': { 1: importStatus },
  'Einwilligung aus {v0} übernommen: {v1} ({v2})': { 1: importStatus },
  'Cloud: {v0} – {v1}, jährlich': { 0: cloud },
  'Cloud: {v0} – {v1}, jährlich ({v2})': { 0: cloud, 2: cloud },
  'Cloud: {v0} – {v1}, monatlich': { 0: cloud },
  'Cloud: {v0} – {v1}, monatlich ({v2})': { 0: cloud, 2: cloud },
};
/** … and every number of an invoice, which can be a draft. */
const INVOICES = Object.keys(ACTIVITY_TEXTS.en).flatMap((de) => {
  const gap = /Rechnung \{v(\d)\}/.exec(de)?.[1];
  return gap ? [[de, { ...GAPS[de], [gap]: invoice }] as const] : [];
});
const TEXTS: DataDict = { ...ACTIVITY_TEXTS, gaps: { ...GAPS, ...Object.fromEntries(INVOICES) } };
/** … and with a stand-in where a name should be. */
const NAMELESS: DataDict = { ...ACTIVITY_TEXTS, gaps: { '„{v0}“ zusammengeführt': { 0: words(W.STAND_INS) } } };

/** Stands for the old and the new value while the sentence around them is translated: they are data, whatever they say … */
const VALUES = ': – → –';
/** … except in the fields the server fills with words of its own. */
const VALUE_WORDS: Record<string, Gap> = { source, lost_reason: lostReason, dnd: field };

/** "Quelle: Messe → Empfehlung · Anna": the row knows its field and who changed it, so a typed label is never taken for one of ours. */
function fieldText(text: string, { field: key, label, actor, opportunityId }: Record<string, any>, lang: DataLang): string {
  const by = ` · ${actor}`;
  if (!label || !text.endsWith(by)) return text;
  const start = opportunityId ? text.indexOf(`“ – ${label}`) + 4 : 0;
  const change = text.slice(start + label.length, -by.length);
  const name = String(key).startsWith('custom.') ? label : field(label, lang);
  const said = dataText(`${text.slice(0, start)}${name}${change === ' geändert' ? change : VALUES} · ${field(actor, lang)}`, lang, W.FIELD_TEXTS);
  const values = change.slice(2).split(' → ');
  const word = values.length === 2 ? VALUE_WORDS[key] : undefined;
  return said.replace(VALUES, () => (word ? `: ${values.map((v) => word(v, lang)).join(' → ')}` : change));
}

/** "Rechnung RE-1 · 119,00 € · bezahlt · aus sevDesk": a list, so it is translated part by part; the first part is the kind and the number. */
function documentText(text: string, { document: kind = '' }: Record<string, any>, lang: DataLang): string {
  const word = (part: string) => dataText(part, lang, W.DOCUMENT_WORDS);
  return text.split(' · ').map((part, i) => (i ? word(part) : word(kind) + part.slice(kind.length))).join(' · ');
}

/**
 * Why the invoice for an accepted quote was not created or sent, a message of the server like the note on the quote (data/invoices.ts).
 * It is stored with 200 characters at most: what broke off at the end is left out.
 */
function problemText(text: string, lang: DataLang): string {
  const list = text.lastIndexOf(' · ');
  const tries = text.length < 200 ? [text] : list > 0 ? [`${text.slice(0, list)} · …`] : [text, text.replace(/^(.*?: .*?: )[\s\S]*$/, '$1…'), text.replace(/^(.*?: )[\s\S]*$/, '$1…')];
  return tries.map((de) => messageText(de, lang)).find((t, i) => t !== tries[i]) ?? text;
}

/** What is left of a person's name, or of a whole text about them, after they asked to be deleted (modules/privacy.ts). */
const DELETED = '[gelöscht]';
const contactKnown = (c: Record<string, any>) => !!(c.first_name || c.last_name || c.email || c.phone);

function summaryText(type: string, text: string, data: Record<string, any>, lang: DataLang): string {
  if (type === 'field.changed' || type === 'deal.field_changed') return fieldText(text, data, lang);
  if (type === 'document.imported') return documentText(text, data, lang);
  if (type === 'quote.problem') return problemText(text, lang);
  if (type === 'sequence.task') return dataText(text, lang, W.TASK_TEXTS);
  // a meeting note starts with its title: typed by a person, unless it is our stand-in
  if (type === 'call.summary' && data.meeting_note_id && !text.startsWith('Gesprächsnotiz: ')) return text;
  if (type === 'contact.merged' && data.from && !contactKnown(data.from)) return dataText(text, lang, NAMELESS);
  const known = dataText(text, lang, TEXTS);
  // a call that failed may show its error instead of a sentence
  return type === 'call.failed' && known === text ? messageText(text, lang) : known;
}

/**
 * The history of a contact in the app's language: the `summary` of each row (data/activities.ts). It is stored in German and stays so;
 * `data` and everything else in a row is left alone.
 */
export function localizeActivities<T extends Record<string, any>>(rows: T[], lang: DataLang | null): T[] {
  if (!lang) return rows;
  const gone = dataText(DELETED, lang, W.STAND_INS);
  return rows.map((r) => (typeof r.summary === 'string' ? { ...r, summary: summaryText(String(r.type), r.summary, r.data ?? {}, lang).replaceAll(DELETED, gone) } : r));
}
