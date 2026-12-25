import { dataText, localizeErrors, type DataLang } from './data.js';
import { CALLS_TEXTS } from './data/calls.js';
import { WORKFLOW_ANSWER_TEXTS, WORKFLOW_LOG_TEXTS } from './data/workflow-log.js';
import { UI_INTL } from './lang.js';

/** Steps whose result is data: the names of the tags, a field with its new value. */
const DATA_STEPS = new Set(['add_tag', 'remove_tag', 'update_field']);
/** Steps that end with the answer of an AI agent or of another app. */
const ANSWER_STEPS = new Set(['agent_run', 'composio_action', 'composio_ai', 'mcp_tool', 'nango_request']);
/** The step did nothing and says why: the reason is a message of the server. */
const REASON = /^(Nicht aufgenommen: |Nicht angerufen: )([\s\S]+)$/;
/** A registration names the date of the webinar: "Donnerstag, 5. November 2026 um 19:00 MEZ" (services/webinar-store.ts). */
const DATE = /(Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag), (\d{1,2})\. (Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember) (\d{4}) um (\d{2}:\d{2}) (\S+)$/;
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const ZONES: Record<string, string> = { MEZ: 'CET', MESZ: 'CEST', WEZ: 'WET', WESZ: 'WEST', OEZ: 'EET', OESZ: 'EEST' };

function dateText(text: string, lang: DataLang): string {
  return text.replace(DATE, (_, _weekday: string, day: string, month: string, year: string, time: string, zone: string) => {
    const at = new Date(Date.UTC(Number(year), MONTHS.indexOf(month), Number(day)));
    const date = new Intl.DateTimeFormat(UI_INTL[lang], { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(at);
    return `${date}, ${time} ${ZONES[zone] ?? zone}`;
  });
}

function messageText(text: string, lang: DataLang): string {
  const known = localizeErrors({ error: text }, lang).error;
  return known === text ? dataText(text, lang, CALLS_TEXTS) : known;
}

function resultText({ type, result: text, skipped, not_run }: Record<string, any>, lang: DataLang): string {
  // the engine's own words, whatever the step: it is paused, or a test run left it out
  if (skipped || not_run) return dataText(text, lang, WORKFLOW_LOG_TEXTS);
  if (DATA_STEPS.has(String(type))) return text;
  if (ANSWER_STEPS.has(String(type))) return dataText(text, lang, WORKFLOW_ANSWER_TEXTS);
  const why = REASON.exec(text);
  const de = why ? why[1] + messageText(why[2], lang) : type === 'webinar_register' ? dateText(text, lang) : text;
  return dataText(de, lang, WORKFLOW_LOG_TEXTS);
}

/**
 * The log of a workflow run in the app's language: what each step says it did (`result`, data/workflow-log.ts) and why it
 * failed (`error`, the error dictionaries). Inputs, outputs and variables are data and stay as they are.
 */
export function localizeRunLog<T extends Record<string, any>>(log: T[], lang: DataLang | null): T[] {
  if (!lang) return log;
  return log.map((l) => ({
    ...l,
    ...(typeof l.result === 'string' ? { result: resultText(l, lang) } : {}),
    ...(typeof l.error === 'string' ? { error: messageText(l.error, lang) } : {}),
  }));
}
