/**
 * Living Boards: the widgets' data in the web app's language (header x-pghl-lang, see server/i18n/data.ts). Only what
 * the widgets write themselves is translated: messages and their buttons, empty states, locked reasons, badges,
 * number and column labels, hints, the default titles of presets, lists and quota widgets, day labels and the German
 * money, percent and date figures. What people created stays as it is: names of deals, contacts, stages, pipelines
 * and saved reports, tags, notes, button labels. A report's own labels (measures, axis, months) are translated in the
 * browser (web/src/pages/ReportKit.tsx → localResult). Without a language the data is returned unchanged.
 */

import { textsOf, type DataLang } from '../i18n/data.js';
import { BOARD_DATA_TEXTS } from '../i18n/data/boards-data.js';
import { BOARD_TEMPLATE_TEXTS } from '../i18n/data/templates-boards.js';
import { errorsOf } from '../i18n/errors.js';
import { packOf } from '../i18n/packs.js';
import { TEXT_LANGS, UI_INTL } from '../i18n/lang.js';
import { makeTranslator, type Translator } from '../i18n/translate.js';
import type { WidgetData } from './boards-data.js';
import type { BoardSpec, WidgetInst } from './boards-model.js';
import type { ListRow, View } from './boards-widgets.js';

/**
 * words: the widget catalogue's words (presets, areas, list names) plus the data's own; the data's win (a deal is "Abierta").
 * full:  for messages and reasons also the app's error texts: a guard's refusal, a route's problem, the names of the areas.
 */
interface BoardTexts {
  words: Translator;
  full: Translator;
}
const boardTexts = new Map<DataLang, BoardTexts>();
function textsFor(lang: DataLang): BoardTexts {
  let t = boardTexts.get(lang);
  if (!t) {
    const words = { ...textsOf(BOARD_TEMPLATE_TEXTS, lang), ...textsOf(BOARD_DATA_TEXTS, lang) };
    t = { words: makeTranslator(words), full: makeTranslator({ ...errorsOf(lang), ...words }) };
    // a language that is not loaded (yet) speaks English: ask again next time
    if (lang === 'en' || lang === 'es' || packOf(lang)) boardTexts.set(lang, t);
  }
  return t;
}
/** Languages that write "12.5%" without a space and with a decimal point; the others keep the German "12,5 %". */
const POINT_PERCENT: ReadonlySet<DataLang> = new Set(TEXT_LANGS.filter((l) => new Intl.NumberFormat(UI_INTL[l]).formatToParts(1.5).some((p) => p.type === 'decimal' && p.value === '.')));
/** Languages that write the month before the day. */
const MONTH_FIRST: ReadonlySet<DataLang> = new Set(TEXT_LANGS.filter((l) => new Intl.DateTimeFormat(UI_INTL[l], { day: 'numeric', month: 'long' }).formatToParts(0).find((p) => p.type === 'day' || p.type === 'month')?.type === 'month'));
/** The currency signs de-DE writes instead of the ISO code. */
const SIGN: Record<string, string> = { '€': 'EUR', $: 'USD', '£': 'GBP', '¥': 'JPY', '₹': 'INR', 'R$': 'BRL', 'AU$': 'AUD', 'CA$': 'CAD', 'NZ$': 'NZD', 'HK$': 'HKD', 'MX$': 'MXN', 'CN¥': 'CNY' };
/** An amount as Intl de-DE writes it ("12.500 €", "-3.000 CHF"): the no-break space before the currency marks it. */
const MONEY = /(-?)(\d{1,3}(?:\.\d{3})*)(?:,(\d+))?\u00a0([A-Z]{2}[$¥]|R\$|[A-Z]{3}|[€$£¥₹])(?![A-Za-z])/g;
/** Widgets whose suggested title is a fixed text (a list's entity, a quota's period); others show names people chose. */
const FIXED_TITLE = new Set(['list', 'quota_attainment', 'sales_leaderboard', 'funnel_overview']);
/** Widgets of this module whose rows use "Unbekannt" for a contact without a name. */
const CORE = new Set(['list', 'tasks', 'inbox', 'pipeline', 'agenda']);

/** German money in a text written the language's way ("-12.500 €" → "-€12,500"); unknown currencies stay. */
function money(s: string, lang: DataLang): string {
  return s.replace(MONEY, (all, minus: string, int: string, dec: string | undefined, sign: string) => {
    const currency = SIGN[sign] ?? (/^[A-Z]{3}$/.test(sign) ? sign : '');
    if (!currency) return all;
    const n = Number(`${minus}${int.replace(/\./g, '')}${dec ? `.${dec}` : ''}`);
    const digits = dec?.length ?? 0;
    try {
      return new Intl.NumberFormat(UI_INTL[lang], { style: 'currency', currency, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
    } catch {
      return all;
    }
  });
}

/** A figure the widgets format themselves: money, "12,5 %", a day "09.12.". Other values stay. */
function figure(s: string, lang: DataLang): string {
  const pct = /^(-?\d+)(?:,(\d+))? %$/.exec(s);
  if (pct) return POINT_PERCENT.has(lang) ? `${pct[1]}${pct[2] ? `.${pct[2]}` : ''}%` : s;
  const day = /^(\d{2})\.(\d{2})\.$/.exec(s);
  if (day) return MONTH_FIRST.has(lang) ? `${day[2]}/${day[1]}` : `${day[1]}/${day[2]}`;
  return money(s, lang);
}

/** A widget's message, hint or label: its own words, or a guard's or route's refusal (server/i18n/errors-*.ts). */
function text(s: string, lang: DataLang): string {
  const out = textsFor(lang).full(s);
  return out === s ? s : money(out, lang);
}

/** A fixed word of the widgets (badge, title, day): only the board dictionaries, never the error catalogue. */
const word = (s: string, lang: DataLang) => textsFor(lang).words(s);

/** "Unbekannt" (a contact without a name) in a title or one of the " · " parts of a subtitle; real names stay. */
function unknown(s: string | undefined, lang: DataLang): string | undefined {
  if (!s || !s.includes('Unbekannt')) return s;
  return s
    .split(' · ')
    .map((p) => (p === 'Unbekannt' ? word(p, lang) : p))
    .join(' · ');
}

/** "Mi., 09.12." again, the language's way, from the day itself. */
function dayLabel(label: string, date: string, lang: DataLang): string {
  const own = word(label, lang);
  if (own !== label || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return own;
  return new Date(`${date}T12:00:00Z`).toLocaleDateString(UI_INTL[lang], { weekday: 'short', day: '2-digit', month: '2-digit', timeZone: 'UTC' });
}

function listRow(r: ListRow, w: WidgetInst | undefined, lang: DataLang): ListRow {
  const core = !!w && CORE.has(w.type);
  // A contact's badge is its first tag: the person's own word.
  const tagBadge = w?.type === 'list' && w.config.entity === 'contacts';
  return {
    ...r,
    ...(core ? { title: unknown(r.title, lang) ?? r.title, subtitle: unknown(r.subtitle, lang) } : {}),
    ...(r.meta ? { meta: figure(word(r.meta, lang), lang) } : {}),
    ...(r.badge && !tagBadge ? { badge: { ...r.badge, text: word(r.badge.text, lang) } } : {}),
  };
}

function viewText(view: View, w: WidgetInst | undefined, lang: DataLang): View {
  const t = (s: string) => text(s, lang);
  const opt = (s: string | undefined) => (s ? t(s) : s);
  const core = !!w && CORE.has(w.type);
  switch (view.kind) {
    case 'number':
      return { ...view, ...(typeof view.value === 'string' ? { value: figure(t(view.value), lang) } : {}), label: opt(view.label), hint: opt(view.hint) };
    case 'numbers':
      return { ...view, items: view.items.map((i) => ({ ...i, label: t(i.label), ...(typeof i.value === 'string' ? { value: figure(t(i.value), lang) } : {}) })), hint: opt(view.hint) };
    case 'list':
      return { ...view, rows: view.rows.map((r) => listRow(r, w, lang)), empty: opt(view.empty) };
    case 'table': {
      const me = w?.type === 'sales_leaderboard' ? (lang === 'en' ? ' (you)' : ' (tú)') : null;
      return {
        ...view,
        columns: view.columns.map((c) => ({ ...c, label: t(c.label) })),
        rows: view.rows.map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, typeof v !== 'string' ? v : me && k === 'name' && v.endsWith(' (du)') ? `${v.slice(0, -5)}${me}` : figure(v, lang)]))),
        empty: opt(view.empty),
      };
    }
    case 'kanban':
      return {
        ...view,
        columns: view.columns.map((c) => ({ ...c, cards: c.cards.map((k) => ({ ...k, ...(core ? { subtitle: unknown(k.subtitle, lang) } : {}), ...(k.meta ? { meta: figure(k.meta, lang) } : {}) })) })),
        empty: opt(view.empty),
      };
    case 'agenda':
      return {
        ...view,
        days: view.days.map((d) => ({ ...d, label: dayLabel(d.label, d.date, lang), items: core ? d.items.map((i) => ({ ...i, title: unknown(i.title, lang) ?? i.title, subtitle: unknown(i.subtitle, lang) })) : d.items })),
        empty: opt(view.empty),
      };
    case 'actions':
      return { ...view, actions: view.actions.map((a) => (a.why ? { ...a, why: t(a.why) } : a)) };
    case 'message':
      return { ...view, text: t(view.text), ...(view.action ? { action: { ...view.action, label: t(view.action.label) } } : {}) };
    case 'locked':
      return { ...view, reason: t(view.reason) };
    default:
      return view;
  }
}

/** The suggested title, when it is a fixed text: a preset's name (not a saved report's), a list's entity, a quota period. */
function fixedTitle(w: WidgetInst | undefined): boolean {
  if (!w) return false;
  if (w.type === 'kpi' || w.type === 'chart') return !w.config.report_id;
  return FIXED_TITLE.has(w.type);
}

/** One widget's view in the language: same kinds, ids, urls, tones and numbers, only the texts translated. */
export function localizeView(view: View, w: WidgetInst | undefined, lang: DataLang): View {
  const out = viewText(view, w, lang);
  return view.title && fixedTitle(w) ? { ...out, title: word(view.title, lang) } : out;
}

/** A board's data (keyed by widget id) in the requested language; unchanged without one. */
export function localizeBoardData(data: Record<string, WidgetData>, spec: BoardSpec, lang: DataLang | null): Record<string, WidgetData> {
  if (!lang) return data;
  const byId = new Map(spec.widgets.map((w) => [w.id, w]));
  return Object.fromEntries(Object.entries(data).map(([id, d]) => [id, { ...d, view: localizeView(d.view, byId.get(id), lang) }]));
}

/** A fixed word of the board screens in the language (the automation status in the settings panel). */
export const boardWord = (s: string, lang: DataLang | null): string => (lang ? word(s, lang) : s);
