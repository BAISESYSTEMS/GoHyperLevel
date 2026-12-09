import { JOURNEY, MODULE_TOURS, GROUPS, TOURS } from './catalog';
import { HANDBOOK_EN } from './handbook.en';
import { HANDBOOK_ES } from './handbook.es';
import { translateTour } from './localize';
import { slug } from './slug';
import type { Tour } from './types';

/**
 * The printable handbook: the whole journey „Firma übernehmen“ as Markdown, generated from the same
 * data as the tours – in German (the tours' own language), English and Spanish (texts from handbook.en.ts / handbook.es.ts).
 * The academy renders it (print → PDF); docs/handbook.de.md, docs/handbook.md and docs/handbook.es.md are copies of it,
 * written by `npm run docs:gen` – tests/academy.test.ts makes sure the copies stay up to date.
 */

export type HandbookLang = 'de' | 'en' | 'es';
/** The languages the tours are translated into (German is the original). */
export type TourLang = Exclude<HandbookLang, 'de'>;

/** The tour dictionaries: every German tour text → its translation (handbook.en.ts, handbook.es.ts). */
const DICTS: Record<TourLang, Record<string, string>> = { en: HANDBOOK_EN, es: HANDBOOK_ES };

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
const SECTIONS_EN: Record<string, string> = {
  agency: 'Agency',
  dashboard: 'Dashboard',
  boards: 'Boards',
  reports: 'Reports',
  project: 'Project',
  conversations: 'Conversations',
  calls: 'Calls',
  calendars: 'Calendar',
  contacts: 'Contacts',
  companies: 'Companies',
  objects: 'Objects',
  properties: 'Properties',
  opportunities: 'Opportunities',
  tasks: 'Tasks',
  campaigns: 'Campaigns',
  workflows: 'Automations',
  social: 'Social Planner',
  attribution: 'Attribution',
  'lead-scoring': 'Lead scoring',
  webinars: 'Webinars',
  funnels: 'Funnels & websites',
  forms: 'Forms & surveys',
  courses: 'Courses',
  community: 'Community',
  invoices: 'Invoices & quotes',
  contracts: 'Contracts',
  products: 'Products',
  affiliates: 'Affiliates',
  calc: 'Profit calculator',
  reviews: 'Reviews',
  accounting: 'Accounting',
  inventory: 'Inventory & purchasing',
  personal: 'People',
  tickets: 'Tickets',
  'help-center': 'Knowledge base',
  surveys: 'Surveys',
  apps: 'Apps',
  settings: 'Settings',
  academy: 'Academy',
};

const TABS_EN: Record<string, string> = {
  'agency/projects': 'Projects',
  'agency/contacts': 'Contacts',
  'agency/deals': 'Deals',
  'agency/tasks': 'Tasks',
  'agency/docs': 'Documents',
  'agency/clients': 'Clients',
  'agency/saas': 'SaaS',
  'agency/snapshots': 'Snapshots',
  'agency/domains': 'Domains',
  'agency/branding': 'White label',
  'agency/integrations': 'Integrations',
  'agency/api': 'API & MCP',
  'agency/audit': 'Log',
  'settings/company': 'Company',
  'settings/messaging': 'Email & SMS',
  'settings/channels': 'Channels',
  'settings/telephony': 'Telephony',
  'settings/billing': 'Invoices',
  'settings/stripe': 'Stripe',
  'settings/reviews': 'Reviews',
  'settings/chat': 'Live chat',
  'settings/ai': 'AI assistant',
  'settings/helpdesk': 'Service',
  'settings/fields': 'Fields & tags',
  'settings/consent': 'Consent & legal',
  'settings/api': 'API & webhooks',
  'settings/import': 'Import',
  'settings/team': 'Team',
  'settings/locations': 'Sub-accounts',
  'settings/account': 'My account',
  'social/calendar': 'Calendar',
  'social/stats': 'Statistics',
  'attribution/report': 'Report',
  'reports/templates': 'Templates',
  'reports/schedules': 'Schedules',
  'reports/new': 'Create report',
  'tickets/uebersicht': 'Overview',
  'tickets/auslastung': 'Workload',
  'surveys/csat': 'Satisfaction (CSAT)',
  'surveys/nps': 'Recommendation (NPS)',
  'properties/company': 'Companies',
  'affiliates/programs': 'Programmes',
  'community/settings': 'Settings',
  'accounting/receipts': 'Receipts',
  'accounting/entries': 'Entries',
  'accounting/bank': 'Bank',
  'accounting/reports': 'Reports',
  'accounting/export': 'Export & finalising',
  'accounting/settings': 'Settings',
  'inventory/movements': 'Movements',
  'inventory/orders': 'Orders',
  'inventory/counts': 'Stocktaking',
  'inventory/valuation': 'Valuation',
  'inventory/places': 'Locations',
  'inventory/settings': 'Settings',
  'personal/overview': 'Overview',
  'personal/employees': 'Staff',
  'personal/absences': 'Absences',
  'personal/time': 'Working time',
  'personal/checklists': 'Checklists',
  'personal/settings': 'Settings',
  'personal/me': 'My area',
  'academy/handbuch': 'Handbook',
  'apps/composio': 'Composio apps',
  'apps/events': 'App events',
  'apps/ai': 'AI & MCP',
  'apps/direct': 'Direct connections',
};

/** The Spanish names of the areas and tabs, as the Spanish app shows them. */
const SECTIONS_ES: Record<string, string> = {
  agency: 'Agencia',
  dashboard: 'Dashboard',
  boards: 'Tableros',
  reports: 'Informes',
  project: 'Proyecto',
  conversations: 'Conversaciones',
  calls: 'Llamadas',
  calendars: 'Calendario',
  contacts: 'Contactos',
  companies: 'Empresas',
  objects: 'Objetos',
  properties: 'Propiedades',
  opportunities: 'Oportunidades',
  tasks: 'Tareas',
  campaigns: 'Campañas',
  workflows: 'Automatizaciones',
  social: 'Social Planner',
  attribution: 'Atribución',
  'lead-scoring': 'Lead scoring',
  webinars: 'Webinars',
  funnels: 'Funnels y sitios web',
  forms: 'Formularios y encuestas',
  courses: 'Cursos',
  community: 'Comunidad',
  invoices: 'Facturas y presupuestos',
  contracts: 'Contratos',
  products: 'Productos',
  affiliates: 'Afiliados',
  calc: 'Calculadora de beneficios',
  reviews: 'Reseñas',
  accounting: 'Contabilidad',
  inventory: 'Inventario y compras',
  personal: 'Personal',
  tickets: 'Tickets',
  'help-center': 'Base de conocimiento',
  surveys: 'Encuestas',
  apps: 'Apps',
  settings: 'Configuración',
  academy: 'Academia',
};

const TABS_ES: Record<string, string> = {
  'agency/projects': 'Proyectos',
  'agency/contacts': 'Contactos',
  'agency/deals': 'Oportunidades',
  'agency/tasks': 'Tareas',
  'agency/docs': 'Documentos',
  'agency/clients': 'Clientes',
  'agency/saas': 'SaaS',
  'agency/snapshots': 'Snapshots',
  'agency/domains': 'Dominios',
  'agency/branding': 'Marca blanca',
  'agency/integrations': 'Integraciones',
  'agency/api': 'API y MCP',
  'agency/audit': 'Registro',
  'settings/company': 'Empresa',
  'settings/messaging': 'Correo y SMS',
  'settings/channels': 'Canales',
  'settings/telephony': 'Telefonía',
  'settings/billing': 'Facturas',
  'settings/stripe': 'Stripe',
  'settings/reviews': 'Reseñas',
  'settings/chat': 'Chat en vivo',
  'settings/ai': 'Asistente de IA',
  'settings/helpdesk': 'Servicio',
  'settings/fields': 'Campos y etiquetas',
  'settings/consent': 'Consentimiento y legal',
  'settings/api': 'API y webhooks',
  'settings/import': 'Importar',
  'settings/team': 'Equipo',
  'settings/locations': 'Subcuentas',
  'settings/account': 'Mi cuenta',
  'social/calendar': 'Calendario',
  'social/stats': 'Estadísticas',
  'attribution/report': 'Informe',
  'reports/templates': 'Plantillas',
  'reports/schedules': 'Envíos programados',
  'reports/new': 'Crear informe',
  'tickets/uebersicht': 'Resumen',
  'tickets/auslastung': 'Carga de trabajo',
  'surveys/csat': 'Satisfacción (CSAT)',
  'surveys/nps': 'Recomendación (NPS)',
  'properties/company': 'Empresas',
  'affiliates/programs': 'Programas',
  'community/settings': 'Configuración',
  'accounting/receipts': 'Comprobantes',
  'accounting/entries': 'Asientos',
  'accounting/bank': 'Banco',
  'accounting/reports': 'Informes',
  'accounting/export': 'Exportar y cerrar',
  'accounting/settings': 'Configuración',
  'inventory/movements': 'Movimientos',
  'inventory/orders': 'Pedidos',
  'inventory/counts': 'Inventario físico',
  'inventory/valuation': 'Valoración',
  'inventory/places': 'Ubicaciones',
  'inventory/settings': 'Configuración',
  'personal/overview': 'Resumen',
  'personal/employees': 'Empleados',
  'personal/absences': 'Ausencias',
  'personal/time': 'Tiempo de trabajo',
  'personal/checklists': 'Listas de control',
  'personal/settings': 'Configuración',
  'personal/me': 'Mi área',
  'academy/handbuch': 'Manual',
  'apps/composio': 'Apps de Composio',
  'apps/events': 'Eventos de apps',
  'apps/ai': 'IA y MCP',
  'apps/direct': 'Conexiones directas',
};

/** „Einstellungen → Telefonie“ (or „Settings → Telephony“) for `settings/telephony`. */
export function placeLabel(route: string, lang: HandbookLang = 'de'): string {
  const [sections, tabs] = lang === 'en' ? [SECTIONS_EN, TABS_EN] : lang === 'es' ? [SECTIONS_ES, TABS_ES] : [SECTIONS, TABS];
  const [a, b] = route.split('/');
  const first = sections[a] ?? a;
  const tab = b ? (tabs[`${a}/${b}`] ?? null) : null;
  return tab ? `${first} → ${tab}` : first;
}

/** The fixed wording around the tour texts. */
const WORDS = {
  de: {
    chapter: (n: number, title: string) => `Kapitel ${n}: ${title}`,
    minutes: (m: number, admin?: boolean) => `ca. ${m} Minuten${admin ? ', nur für die Agentur' : ''}`,
    howTo: "*So geht's:*",
    learned: '**Das hast du gelernt:**',
    more: 'Mehr dazu:',
    title: (brand: string) => `Handbuch: Die Firma mit ${brand} übernehmen`,
    intro: (brand: string, chapters: number, hours: number) =>
      `Dieses Handbuch ist die gedruckte Fassung des Gesamt-Guides **„Firma übernehmen“** aus der **Akademie** (Menüpunkt *Akademie* in ${brand}). Es führt eine Nachfolgerin oder einen Nachfolger in ${chapters} Kapiteln durch alles, was man braucht, um die Firma zu führen – vom sicheren Zugang über die Tagesroutine bis zum Betrieb des Servers. Zusammen dauert das etwa ${hours} Stunden; jedes Kapitel lässt sich einzeln machen und später fortsetzen.`,
    tip: '> Am besten machst du die Kapitel direkt in der App: Die Tour markiert dort jedes Feld und jeden Knopf, erklärt ihn und wartet, bis du ihn ausprobiert hast. Zum Üben legt die Akademie auf Wunsch eine **Übungs-Firma** mit erfundenen Kunden an – dort kann nichts kaputtgehen und nichts wird verschickt.',
    contents: '**Inhalt**',
    appendix: '## Anhang: Alle Modul-Touren',
    appendixIntro: 'Neben dem Gesamt-Guide gibt es für jeden Bereich eine kurze Tour (5–15 Schritte). Du findest sie in der Akademie oder über das **?** oben rechts auf jeder Seite.',
    tour: (steps: number, m: number, admin?: boolean) => `${steps} Schritte, ca. ${m} Min.${admin ? ', Agentur' : ''}`,
  },
  en: {
    chapter: (n: number, title: string) => `Chapter ${n}: ${title}`,
    minutes: (m: number, admin?: boolean) => `about ${m} minutes${admin ? ', agency only' : ''}`,
    howTo: '*How to:*',
    learned: '**What you have learnt:**',
    more: 'More:',
    title: (brand: string) => `Handbook: Taking over the company with ${brand}`,
    intro: (brand: string, chapters: number, hours: number) =>
      `This handbook is the printed version of the complete guide **“Taking over the company”** from the **Academy** (the *Academy* menu item in ${brand}). In ${chapters} chapters it takes a successor through everything needed to run the company – from secure access and the daily routine to running the server. Altogether it takes about ${hours} hours; each chapter can be done on its own and resumed later.`,
    tip: '> The best way is to do the chapters directly in the app: there the tour highlights every field and button, explains it and waits until you have tried it. For practice, the Academy can create a **practice company** with made-up customers – nothing can break there and nothing is sent.',
    contents: '**Contents**',
    appendix: '## Appendix: All module tours',
    appendixIntro: 'Besides the complete guide, every area has a short tour (5–15 steps). You will find them in the Academy or via the **?** at the top right of every page.',
    tour: (steps: number, m: number, admin?: boolean) => `${steps} steps, about ${m} min.${admin ? ', agency' : ''}`,
  },
  es: {
    chapter: (n: number, title: string) => `Capítulo ${n}: ${title}`,
    minutes: (m: number, admin?: boolean) => `unos ${m} minutos${admin ? ', solo para la agencia' : ''}`,
    howTo: '*Cómo se hace:*',
    learned: '**Lo que has aprendido:**',
    more: 'Más información:',
    title: (brand: string) => `Manual: Hacerse cargo de la empresa con ${brand}`,
    intro: (brand: string, chapters: number, hours: number) =>
      `Este manual es la versión impresa de la guía completa **“Hacerse cargo de la empresa”** de la **Academia** (la opción *Academia* del menú de ${brand}). En ${chapters} capítulos acompaña a quien toma el relevo por todo lo necesario para dirigir la empresa: desde el acceso seguro y la rutina diaria hasta el funcionamiento del servidor. En total lleva unas ${hours} horas; cada capítulo se puede hacer por separado y continuar más tarde.`,
    tip: '> Lo mejor es hacer los capítulos directamente en la app: allí la guía resalta cada campo y cada botón, lo explica y espera a que lo pruebes. Para practicar, la Academia puede crear una **empresa de práctica** con clientes inventados: ahí no se puede romper nada y no se envía nada.',
    contents: '**Contenido**',
    appendix: '## Anexo: Todas las guías por módulo',
    appendixIntro: 'Además de la guía completa, cada área tiene una guía breve (5–15 pasos). Las encuentras en la Academia o en el **?** arriba a la derecha de cada página.',
    tour: (steps: number, m: number, admin?: boolean) => `${steps} pasos, unos ${m} min.${admin ? ', agencia' : ''}`,
  },
} satisfies Record<HandbookLang, unknown>;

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
  // Spanish links to the English pages (the guides in docs/ are English and German)
  const mapped = DOCS_EN[`${docs.file}${anchor}`];
  if (mapped) return mapped;
  // German pages (`growth.de`) have their English twin next to them (`growth.md`).
  return `${docs.file === 'README' ? '../README' : docs.file.replace(/\.de$/, '')}.md${anchor}`;
}

/** The German texts the handbook prints – what handbook.en.ts has to translate. */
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
 * „Mach's für mich“ label), „Das hast du gelernt“, the docs link and the group names. handbook.en.ts and handbook.es.ts
 * translate all of them, so a tour plays in the UI language.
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
export const missingTranslations = (lang: TourLang = 'en') => tourTexts().filter((s) => !has(DICTS[lang], s));
/** Lines of handbook.<lang>.ts whose German text is no longer used. */
export const unusedTranslations = (lang: TourLang = 'en') => {
  const used = new Set(tourTexts());
  return Object.keys(DICTS[lang]).filter((k) => !used.has(k));
};

function chapter(t: Tour, brand: string, lang: HandbookLang): string {
  const w = WORDS[lang];
  const tr = translator(lang);
  const plain = (s: string) => tr(s).replace(/\{brand\}/g, brand).replace(/\s+/g, ' ').trim();
  const out: string[] = [];
  out.push(`## ${w.chapter(t.chapter!, tr(t.title))}`, '', `${plain(t.summary)} *(${w.minutes(t.minutes, t.admin)})*`, '');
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

/** German stays as written; English and Spanish come from handbook.en.ts / handbook.es.ts (a text without a line falls back to German). */
const translator = (lang: HandbookLang) => (s: string) => (lang === 'de' ? s : (DICTS[lang][s] ?? s));

/** A tour text (title, summary, group, step …) in the UI language. */
export const tourText = (s: string, lang: HandbookLang): string => translator(lang)(s);

/** The tour in the UI language (the tour card loads its dictionary lazily: tour/localize.ts). */
export const localTour = (t: Tour, lang: HandbookLang): Tour => (lang === 'de' ? t : translateTour(t, translator(lang)));

export function handbookMarkdown(brand = 'HyperLevel', lang: HandbookLang = 'de'): string {
  const w = WORDS[lang];
  const tr = translator(lang);
  const plain = (s: string) => tr(s).replace(/\{brand\}/g, brand).replace(/\s+/g, ' ').trim();
  const minutes = JOURNEY.reduce((s, t) => s + t.minutes, 0);
  const out: string[] = [
    `# ${w.title(brand)}`,
    '',
    w.intro(brand, JOURNEY.length, Math.round(minutes / 60)),
    '',
    w.tip,
    '',
    w.contents,
    '',
    ...JOURNEY.map((t) => `${t.chapter}. [${tr(t.title)}](#${slug(w.chapter(t.chapter!, tr(t.title)))}) – ${plain(t.summary)}`),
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
    for (const t of list) out.push(`- **${plain(t.title)}** (${w.tour(t.steps.length, t.minutes, t.admin)}) – ${plain(t.summary)}`);
    out.push('');
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

/** The handbook's files in docs/, written by `npm run docs:gen`. */
export const HANDBOOK_FILES: Record<HandbookLang, string> = { en: 'docs/handbook.md', de: 'docs/handbook.de.md', es: 'docs/handbook.es.md' };

/** A file in docs/: the handbook with the language switcher on top (docs/self-hosting.md does the same by hand). */
export function handbookDoc(lang: HandbookLang, brand = 'HyperLevel'): string {
  const names: Record<HandbookLang, [string, string]> = { en: ['English', 'handbook.md'], de: ['Deutsch', 'handbook.de.md'], es: ['Español', 'handbook.es.md'] };
  const switcher = (['en', 'de', 'es'] as const).map((l) => (l === lang ? `**${names[l][0]}**` : `[${names[l][0]}](${names[l][1]})`)).join(' · ');
  return `${switcher}\n\n${handbookMarkdown(brand, lang)}`;
}
