import { JOURNEY, MODULE_TOURS, GROUPS, TOURS } from './catalog';
import { handbookPack, translateTour, type HandbookWords } from './localize';
import { LOCALES, type Locale } from '../i18n/registry';
import { slug } from './slug';
import type { Tour } from './types';

/**
 * The printable handbook: the whole journey „Firma übernehmen“ as Markdown, generated from the same data as the tours –
 * in German (the tours' own language) and in every other language of the app (handbook.<lang>.ts holds the tour texts,
 * the menu's names and the wording; `loadHandbook(lang)` in localize.ts must have loaded it). The academy renders it
 * (print → PDF); docs/handbook.de.md, docs/handbook.md, docs/handbook.es.md … are copies of it, written by
 * `npm run docs:gen` – tests/academy.test.ts makes sure the copies stay up to date.
 */

/** The languages of the handbook and the tours: those of the app. */
export type HandbookLang = Locale;
/** The languages the tours are translated into (German is the original). */
export type TourLang = Exclude<HandbookLang, 'de'>;
export const TOUR_LANGS = (Object.keys(LOCALES) as HandbookLang[]).filter((l): l is TourLang => l !== 'de');

/** The tour dictionary of a language: every German tour text → its translation. */
const dictOf = (lang: TourLang): Record<string, string> => handbookPack(lang)?.texts ?? {};

const SECTIONS: Record<string, string> = {
  agency: 'Agentur',
  dashboard: 'Dashboard',
  boards: 'Boards',
  reports: 'Berichte',
  project: 'Projekt',
  conversations: 'Konversationen',
  calls: 'Anrufe',
  calendars: 'Kalender',
  contacts: 'Kontakte',
  companies: 'Firmen',
  objects: 'Objekte',
  properties: 'Eigenschaften',
  opportunities: 'Opportunities',
  tasks: 'Aufgaben',
  campaigns: 'Kampagnen',
  workflows: 'Automationen',
  social: 'Social Planner',
  attribution: 'Attribution',
  'lead-scoring': 'Lead-Scoring',
  webinars: 'Webinare',
  funnels: 'Funnels & Websites',
  forms: 'Formulare & Umfragen',
  courses: 'Kurse',
  community: 'Community',
  invoices: 'Rechnungen & Angebote',
  contracts: 'Verträge',
  products: 'Produkte',
  affiliates: 'Affiliates',
  calc: 'Gewinnrechner',
  reviews: 'Bewertungen',
  accounting: 'Buchhaltung',
  inventory: 'Lager & Einkauf',
  personal: 'Personal',
  tickets: 'Tickets',
  'help-center': 'Wissensdatenbank',
  surveys: 'Umfragen',
  apps: 'Apps',
  settings: 'Einstellungen',
  academy: 'Akademie',
};

const TABS: Record<string, string> = {
  'agency/projects': 'Projekte',
  'agency/contacts': 'Kontakte',
  'agency/deals': 'Deals',
  'agency/tasks': 'Aufgaben',
  'agency/docs': 'Dokumente',
  'agency/clients': 'Kunden',
  'agency/saas': 'SaaS',
  'agency/snapshots': 'Snapshots',
  'agency/domains': 'Domains',
  'agency/branding': 'White-Label',
  'agency/integrations': 'Integrationen',
  'agency/api': 'API & MCP',
  'agency/audit': 'Protokoll',
  'settings/company': 'Firma',
  'settings/messaging': 'E-Mail & SMS',
  'settings/channels': 'Kanäle',
  'settings/telephony': 'Telefonie',
  'settings/billing': 'Rechnungen',
  'settings/stripe': 'Stripe',
  'settings/reviews': 'Bewertungen',
  'settings/chat': 'Live-Chat',
  'settings/ai': 'KI-Assistent',
  'settings/helpdesk': 'Service',
  'settings/fields': 'Felder & Tags',
  'settings/consent': 'Einwilligung & Recht',
  'settings/api': 'API & Webhooks',
  'settings/import': 'Import',
  'settings/team': 'Team',
  'settings/locations': 'Sub-Accounts',
  'settings/account': 'Mein Konto',
  'social/calendar': 'Kalender',
  'social/stats': 'Statistik',
  'attribution/report': 'Bericht',
  'reports/templates': 'Vorlagen',
  'reports/schedules': 'Zeitpläne',
  'reports/new': 'Bericht erstellen',
  'tickets/uebersicht': 'Übersicht',
  'tickets/auslastung': 'Auslastung',
  'surveys/csat': 'Zufriedenheit (CSAT)',
  'surveys/nps': 'Weiterempfehlung (NPS)',
  'properties/company': 'Firmen',
  'affiliates/programs': 'Programme',
  'community/settings': 'Einstellungen',
  'accounting/receipts': 'Belege',
  'accounting/entries': 'Buchungen',
  'accounting/bank': 'Bank',
  'accounting/reports': 'Auswertungen',
  'accounting/export': 'Export & Festschreibung',
  'accounting/settings': 'Einstellungen',
  'inventory/movements': 'Bewegungen',
  'inventory/orders': 'Bestellungen',
  'inventory/counts': 'Inventur',
  'inventory/valuation': 'Bewertung',
  'inventory/places': 'Lagerorte',
  'inventory/settings': 'Einstellungen',
  'personal/overview': 'Übersicht',
  'personal/employees': 'Mitarbeiter',
  'personal/absences': 'Abwesenheiten',
  'personal/time': 'Arbeitszeit',
  'personal/checklists': 'Checklisten',
  'personal/settings': 'Einstellungen',
  'personal/me': 'Mein Bereich',
  'academy/handbuch': 'Handbuch',
  'apps/composio': 'Composio-Apps',
  'apps/events': 'App-Ereignisse',
  'apps/ai': 'KI & MCP',
  'apps/direct': 'Direkt-Verbindungen',
};

/** The English names of the areas and tabs, as the English app shows them. */
/** „Einstellungen → Telefonie“ (or „Settings → Telephony“) for `settings/telephony`. */
export function placeLabel(route: string, lang: HandbookLang = 'de'): string {
  const own = handbookPack(lang);
  const sections = own?.sections ?? SECTIONS;
  const tabs = own?.tabs ?? TABS;
  const [a, b] = route.split('/');
  const first = sections[a] ?? a;
  const tab = b ? (tabs[`${a}/${b}`] ?? null) : null;
  return tab ? `${first} → ${tab}` : first;
}

/** The fixed wording around the tour texts – German; the other languages have theirs in handbook.<lang>.ts. */
const WORDS: HandbookWords = {
  chapter: 'Kapitel {n}: {title}',
  minutes: 'ca. {m} Minuten',
  minutesAgency: 'ca. {m} Minuten, nur für die Agentur',
  howTo: '*So geht\'s:*',
  learned: '**Das hast du gelernt:**',
  more: 'Mehr dazu:',
  title: 'Handbuch: Die Firma mit {brand} übernehmen',
  intro: 'Dieses Handbuch ist die gedruckte Fassung des Gesamt-Guides **„Firma übernehmen“** aus der **Akademie** (Menüpunkt *Akademie* in {brand}). Es führt eine Nachfolgerin oder einen Nachfolger in {chapters} Kapiteln durch alles, was man braucht, um die Firma zu führen – vom sicheren Zugang über die Tagesroutine bis zum Betrieb des Servers. Zusammen dauert das etwa {hours} Stunden; jedes Kapitel lässt sich einzeln machen und später fortsetzen.',
  tip: '> Am besten machst du die Kapitel direkt in der App: Die Tour markiert dort jedes Feld und jeden Knopf, erklärt ihn und wartet, bis du ihn ausprobiert hast. Zum Üben legt die Akademie auf Wunsch eine **Übungs-Firma** mit erfundenen Kunden an – dort kann nichts kaputtgehen und nichts wird verschickt.',
  contents: '**Inhalt**',
  appendix: '## Anhang: Alle Modul-Touren',
  appendixIntro: 'Neben dem Gesamt-Guide gibt es für jeden Bereich eine kurze Tour (5–15 Schritte). Du findest sie in der Akademie oder über das **?** oben rechts auf jeder Seite.',
  tour: '{steps} Schritte, ca. {m} Min.',
  tourAgency: '{steps} Schritte, ca. {m} Min., Agentur',
};
const wordsOf = (lang: HandbookLang): HandbookWords => handbookPack(lang)?.words ?? WORDS;
/** Fills the placeholders of a wording. */
const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));

/** Where a chapter's „Mehr dazu“ link points in the English handbook when the English page has other headings. */
const DOCS_EN: Record<string, string> = {
  'README#funktionen': '../README.md#features',
  'README#als-agentur': '../README.md#features',
  'README#blog--kurse': 'courses.md',
  'README#community': 'community.md',
  'README#backup': 'backups.md',
  'self-hosting.de#google-bewertungen': 'self-hosting.md#google-reviews',
};

function docTarget(docs: NonNullable<Tour['docs']>, lang: HandbookLang): string {
  const anchor = docs.anchor ? `#${docs.anchor}` : '';
  if (lang === 'de') return `${docs.file === 'README' ? '../README.de.md' : `${docs.file}.md`}${anchor}`;
  // every other language links to the English pages, which have its version one click away (the switcher on top)
  const mapped = DOCS_EN[`${docs.file}${anchor}`];
  if (mapped) return mapped;
  // German pages (`growth.de`) have their English twin next to them (`growth.md`).
  return `${docs.file === 'README' ? '../README' : docs.file.replace(/\.de$/, '')}.md${anchor}`;
}

/** The German texts the handbook prints – what handbook.<lang>.ts has to translate. */
export function handbookTexts(): string[] {
  const texts = new Set<string>();
  for (const t of JOURNEY) {
    for (const s of [t.title, t.summary, ...t.steps.flatMap((st) => [st.title, st.text, st.do ?? '']), ...t.learned, t.docs?.label ?? '']) if (s) texts.add(s);
  }
  for (const g of GROUPS) {
    const list = MODULE_TOURS.filter((t) => t.group === g.id);
    if (!list.length) continue;
    texts.add(g.label);
    for (const t of list) texts.add(t.title).add(t.summary);
  }
  return [...texts];
}

/**
 * Every German text a tour shows – title, summary, steps (title, text, what to do, hint when the element is missing, the
 * „Mach's für mich“ label), „Das hast du gelernt“, the docs link and the group names. handbook.<lang>.ts
 * translates all of them, so a tour plays in the UI language.
 */
export function tourTexts(): string[] {
  const texts = new Set<string>(handbookTexts());
  for (const t of TOURS) {
    const steps = t.steps.flatMap((st) => [st.title, st.text, st.do ?? '', st.missing ?? '', st.demo?.label ?? '']);
    for (const s of [t.title, t.summary, ...steps, ...t.learned, t.docs?.label ?? '']) if (s) texts.add(s);
  }
  for (const g of GROUPS) texts.add(g.label);
  return [...texts];
}

const has = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);
/** German tour texts without a line in handbook.<lang>.ts – they would show in German. */
export const missingTranslations = (lang: TourLang = 'en') => tourTexts().filter((s) => !has(dictOf(lang), s));
/** Lines of handbook.<lang>.ts whose German text is no longer used. */
export const unusedTranslations = (lang: TourLang = 'en') => {
  const used = new Set(tourTexts());
  return Object.keys(dictOf(lang)).filter((k) => !used.has(k));
};

function chapter(t: Tour, brand: string, lang: HandbookLang): string {
  const w = wordsOf(lang);
  const tr = translator(lang);
  const plain = (s: string) => tr(s).replace(/\{brand\}/g, brand).replace(/\s+/g, ' ').trim();
  const out: string[] = [];
  out.push(`## ${fill(w.chapter, { n: t.chapter!, title: tr(t.title) })}`, '', `${plain(t.summary)} *(${fill(t.admin ? w.minutesAgency : w.minutes, { m: t.minutes })})*`, '');
  let place = '';
  t.steps.forEach((s, i) => {
    const here = s.route ? placeLabel(s.route, lang) : '';
    const where = here && here !== place ? ` *(${here})*` : '';
    if (here) place = here;
    const extra = s.do ? ` – ${w.howTo} ${plain(s.do)}` : '';
    out.push(`${i + 1}. **${plain(s.title)}**${where} – ${plain(s.text)}${extra}`);
  });
  out.push('', w.learned, '');
  for (const l of t.learned) out.push(`- ${plain(l)}`);
  if (t.docs) out.push('', `${w.more} [${tr(t.docs.label)}](${docTarget(t.docs, lang)})`);
  out.push('');
  return out.join('\n');
}

/** German stays as written; the other languages come from handbook.<lang>.ts (a text without a line falls back to German). */
const translator = (lang: HandbookLang) => (s: string) => (lang === 'de' ? s : (dictOf(lang)[s] ?? s));

/** A tour text (title, summary, group, step …) in the UI language. */
export const tourText = (s: string, lang: HandbookLang): string => translator(lang)(s);

/** The tour in the UI language (the tour card loads its dictionary lazily: tour/localize.ts). */
export const localTour = (t: Tour, lang: HandbookLang): Tour => (lang === 'de' ? t : translateTour(t, translator(lang)));

export function handbookMarkdown(brand = 'HyperLevel', lang: HandbookLang = 'de'): string {
  const w = wordsOf(lang);
  const tr = translator(lang);
  const plain = (s: string) => tr(s).replace(/\{brand\}/g, brand).replace(/\s+/g, ' ').trim();
  const minutes = JOURNEY.reduce((s, t) => s + t.minutes, 0);
  const out: string[] = [
    `# ${fill(w.title, { brand })}`,
    '',
    fill(w.intro, { brand, chapters: JOURNEY.length, hours: Math.round(minutes / 60) }),
    '',
    w.tip,
    '',
    w.contents,
    '',
    ...JOURNEY.map((t) => `${t.chapter}. [${tr(t.title)}](#${slug(fill(w.chapter, { n: t.chapter!, title: tr(t.title) }))}) – ${plain(t.summary)}`),
    '',
    '---',
    '',
  ];
  for (const t of JOURNEY) out.push(chapter(t, brand, lang), '---', '');
  out.push(w.appendix, '', w.appendixIntro, '');
  for (const g of GROUPS) {
    const list = MODULE_TOURS.filter((t) => t.group === g.id);
    if (!list.length) continue;
    out.push(`### ${tr(g.label)}`, '');
    for (const t of list) out.push(`- **${plain(t.title)}** (${fill(t.admin ? w.tourAgency : w.tour, { steps: t.steps.length, m: t.minutes })}) – ${plain(t.summary)}`);
    out.push('');
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

/** The handbook's files in docs/, written by `npm run docs:gen`: the English one is the page without a language in its name. */
export const HANDBOOK_FILES = Object.fromEntries((Object.keys(LOCALES) as HandbookLang[]).map((l) => [l, l === 'en' ? 'docs/handbook.md' : `docs/handbook.${l}.md`])) as Record<HandbookLang, string>;
/** The order of the language switcher on top of the pages in docs/. */
const HANDBOOK_ORDER: HandbookLang[] = ['en', 'de', ...TOUR_LANGS.filter((l) => l !== 'en')];

/** A file in docs/: the handbook with the language switcher on top (the guides in docs/ have the same). */
export function handbookDoc(lang: HandbookLang, brand = 'HyperLevel'): string {
  const switcher = HANDBOOK_ORDER.map((l) => (l === lang ? `**${LOCALES[l].name}**` : `[${LOCALES[l].name}](${HANDBOOK_FILES[l].replace('docs/', '')})`)).join(' · ');
  return `${switcher}\n\n${handbookMarkdown(brand, lang)}`;
}
