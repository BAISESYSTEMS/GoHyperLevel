import { dataText, localizeErrors, type DataLang } from './data.js';
import { CALLS_TEXTS } from './data/calls.js';

/**
 * What the texts stored in German have in common – a workflow's run log (workflow-log.ts) and a contact's history (activity-log.ts):
 * the dates and the messages of the server inside them.
 */

const DAYS = '(?:Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag)';
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
/** "Donnerstag, 5. November 2026 um 19:00 MEZ" (whenText, services/webinar-store.ts) */
const LONG = new RegExp(`${DAYS}, (\\d{1,2})\\. (${MONTHS.join('|')}) (\\d{4}) um (\\d{2}:\\d{2}) (\\S+)$`);
/** "Do., 05.11.2026, 19:00" (formatInTz, core/time.ts), "05.11.2026" (deDate, services/creator-kit.ts) */
const SHORT = /(?:(?:Mo|Di|Mi|Do|Fr|Sa|So)\.?, )?\b(\d{2})\.(\d{2})\.(\d{4})(?:, (\d{2}:\d{2}))?$/;
const ZONES: Record<string, string> = { MEZ: 'CET', MESZ: 'CEST', WEZ: 'WET', WESZ: 'WEST', OEZ: 'EET', OESZ: 'EEST' };

function dayText(lang: DataLang, [year, month, day]: number[], style: 'long' | 'short', weekday: boolean): string {
  const part = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'es-ES', { timeZone: 'UTC', ...o }).format(Date.UTC(year, month - 1, day));
  const date = part({ day: 'numeric', month: style, year: 'numeric' });
  return weekday ? `${part({ weekday: style })}, ${date}` : date;
}

/** The date at the end of a text, as the app's language writes it. */
export function dateText(text: string, lang: DataLang): string {
  return text
    .replace(LONG, (_, d: string, m: string, y: string, time: string, zone: string) => `${dayText(lang, [Number(y), MONTHS.indexOf(m) + 1, Number(d)], 'long', true)}, ${time} ${ZONES[zone] ?? zone}`)
    .replace(SHORT, (all: string, d: string, m: string, y: string, time?: string) => `${dayText(lang, [Number(y), Number(m), Number(d)], 'short', !/^\d/.test(all))}${time ? `, ${time}` : ''}`);
}

/** Why something did not work: a message of the server (the error dictionaries, the rules for calls), or the text of another service as it is. */
export function messageText(text: string, lang: DataLang): string {
  const known = localizeErrors({ error: text }, lang).error;
  return known === text ? dataText(text, lang, CALLS_TEXTS) : known;
}
