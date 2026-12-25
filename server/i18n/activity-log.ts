import { dataSentence, dataText, type DataDict, type DataLang, type Gap } from './data.js';
import { ACTIVITY_TEXTS } from './data/activities.js';
import * as W from './data/activity-words.js';
import { OWN_OBJECT_TEXTS, RECORD_TEXTS } from './data/record-activities.js';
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
const actorWord = words(W.ACTOR_WORDS);
const lostReason = words(W.LOST_WORDS);
const invoice = words(W.INVOICE_WORDS);
const standIn = words(W.STAND_INS);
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
const NAMELESS: DataDict = { ...ACTIVITY_TEXTS, gaps: { '„{v0}“ zusammengeführt': { 0: standIn } } };

/** The values of a changed field are data, except in the fields the server fills with words of its own. */
const VALUE_WORDS: Record<string, Gap> = { source, lost_reason: lostReason, dnd: field };
/** "Messe → Empfehlung": the old and the new value. A long text can break off before the new one. */
const oldAndNew = (text: string): string[] => {
  const at = text.indexOf(' → ');
  return at < 0 ? [text, '…'] : [text.slice(0, at), text.slice(at + 3)];
};

/** "Quelle: Messe → Empfehlung · Anna": the row knows its field and who changed it, so a typed label is never taken for one of ours. */
function fieldText(text: string, { field: key, label, actor, opportunityId }: Record<string, any>, lang: DataLang): string {
  const by = ` · ${actor}`;
  const start = opportunityId ? text.indexOf(`“ – ${label}`) + 4 : 0;
  if (!label || !text.startsWith(label, start) || !text.endsWith(by)) return text;
  const change = text.slice(start + label.length, -by.length);
  const values = change === ' geändert' ? [] : oldAndNew(change.slice(2));
  const word = change.split(' → ').length === 2 ? VALUE_WORDS[key] : undefined;
  const said = [String(key).startsWith('custom.') ? label : field(label, lang), ...values.map((v) => word?.(v, lang) ?? v), actorWord(actor, lang)];
  if (!opportunityId) return dataSentence(values.length ? '{v0}: {v1} → {v2} · {v3}' : '{v0} geändert · {v1}', said, lang, W.FIELD_TEXTS);
  const deal = text.slice('Deal „'.length, start - 4);
  return dataSentence(values.length ? 'Deal „{v0}“ – {v1}: {v2} → {v3} · {v4}' : 'Deal „{v0}“ – {v1} geändert · {v2}', [deal, ...said], lang, W.FIELD_TEXTS);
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

/** The `summary` of each row in the app's language. It is stored in German and stays so; `data` and everything else in a row is left alone. */
function localizeSummaries<T extends Record<string, any>>(rows: T[], lang: DataLang, say: (type: string, text: string, data: Record<string, any>) => string): T[] {
  const gone = dataText(DELETED, lang, W.STAND_INS);
  return rows.map((r) => (typeof r.summary === 'string' ? { ...r, summary: say(String(r.type), r.summary, r.data ?? {}).replaceAll(DELETED, gone) } : r));
}

/** The history of a contact (data/activities.ts). */
export function localizeActivities<T extends Record<string, any>>(rows: T[], lang: DataLang | null): T[] {
  return lang ? localizeSummaries(rows, lang, (type, text, data) => summaryText(type, text, data, lang)) : rows;
}

// --- companies and records of custom objects (modules/object-schema.ts) ---

interface Field {
  key: string;
  label: string;
  type: string;
}
/** Whose words the names in a history are. */
export interface RecordNames {
  /** The fields the object came with, under their German label. */
  builtin: readonly Field[];
  /** The fields people added to it. */
  own: readonly Field[];
  /** What people called their own objects. */
  objects: readonly string[];
}

const companyWord = words(W.COMPANY_SOURCE_WORDS);
const companySource: Gap = (value, lang) => {
  const known = companyWord(value, lang);
  return known === value ? source(value, lang) : known;
};
const checkbox = words(W.CHECKBOX_WORDS);
const RECORDS: DataDict = {
  ...RECORD_TEXTS,
  gaps: {
    'Firma angelegt ({v0})': { 0: companySource },
    'Aus {v0} ergänzt: {v1}': { 0: companySource },
    // "Unbekannt" stands for a contact without a name, email address and phone number; the row does not tell whether somebody typed it
    'Kontakt „{v0}“ verknüpft': { 0: standIn },
    'Kontakt „{v0}“ entfernt': { 0: standIn },
  },
};

const OWNER_CHANGED = 'Zuständig geändert';
/** updateCompany and updateRecord store that many characters at most. */
const MAX_CHANGES = 480;

/** "Telefon: – → 030 1234" */
function changeText(text: string, f: Field | undefined, ours: boolean, lang: DataLang): string {
  const label = f && text.startsWith(`${f.label}: `) ? f.label : text.split(': ')[0]; // renamed since: the text has its old name
  const values = text.slice(label.length + 2);
  if (!values) return text;
  const value: Gap = f?.type === 'checkbox' ? checkbox : (v) => v;
  return dataSentence('{v0}: {v1} → {v2}', [ours ? field(label, lang) : label, ...oldAndNew(values).map((v) => value(v, lang))], lang, RECORD_TEXTS);
}

/**
 * "Telefon: – → 030 1234 · Newsletter: nein → ja · Zuständig geändert": the row names its fields in this order, so what somebody typed is
 * not taken for a label or a word of ours.
 */
function changesText(stored: string, { changed = [] }: Record<string, any>, lang: DataLang, { builtin, own }: RecordNames): string {
  const [, head = '', last] = /^([\s\S]* [·→] )?([\s\S]*)$/.exec(stored)!;
  // a word of ours that broke off at the end of a long text is left out
  const ending = head.endsWith('→ ') ? ['ja', 'nein'] : [OWNER_CHANGED, ...builtin.map((f) => `${f.label}: `)];
  let text = stored.length === MAX_CHANGES && ending.some((x) => x !== last && x.startsWith(last)) ? `${head}…` : stored;
  const owner = !builtin.length && last === OWNER_CHANGED && !head.endsWith('→ '); // behind an arrow somebody typed it
  if (owner) text = head.slice(0, -3);

  const said: string[] = [];
  let group: (Field | undefined)[] = [];
  const say = (part: string) => {
    const parts = part.split(' · ');
    const each = parts.length === group.length && parts.every((x) => x.includes(' → ')) ? parts : [part];
    said.push(...each.map((x, i) => changeText(x, group[i], builtin.includes(group[i]!), lang)));
  };
  for (const key of changed as string[]) {
    const f = builtin.find((x) => x.key === key) ?? own.find((x) => x.key === key.replace(/^custom\./, ''));
    // its label stands behind the new value of the field before; one renamed or deleted since goes along with that field
    const arrow = text.indexOf(' → ');
    const at = f && group.length && arrow >= 0 ? text.indexOf(` · ${f.label}: `, arrow) : -1;
    if (at >= 0) {
      say(text.slice(0, at));
      text = text.slice(at + 3);
      group = [];
    }
    group.push(f);
  }
  if (text) say(text);
  if (owner) said.push(dataText(OWNER_CHANGED, lang, RECORD_TEXTS));
  return said.join(' · ');
}

function recordText(type: string, text: string, data: Record<string, any>, lang: DataLang, names: RecordNames): string {
  if (type === 'company.updated' || type === 'record.updated') return changesText(text, data, lang, names);
  // "Fahrzeug angelegt", "Fahrzeug „BMW“ verknüpft": an own object can have the name of a built-in one
  const typed = type === 'record.created' || (type.startsWith('association.') && names.objects.some((label) => text.startsWith(`${label} „`)));
  const known = typed ? text : dataText(text, lang, RECORDS);
  if (known !== text) return known;
  const said = dataText(text, lang, OWN_OBJECT_TEXTS);
  const nameless = /^([\s\S]+) „(\1 ohne Namen)“/.exec(text)?.[2]; // the stand-in for a record without a name
  return nameless ? said.replace(nameless, () => dataText(nameless, lang, OWN_OBJECT_TEXTS)) : said;
}

/** The history of a company or of a record of a custom object (data/record-activities.ts). */
export function localizeRecordActivities<T extends Record<string, any>>(rows: T[], lang: DataLang, names: RecordNames): T[] {
  return localizeSummaries(rows, lang, (type, text, data) => recordText(type, text, data, lang, names));
}
