import type { PlanKey } from './cloud.js';
import type { WlLang } from './cloud-waitlist.js';

/**
 * The words of the pricing page (/cloud) and the signup (/start) in German and English. Spanish visitors get English here (the waitlist
 * pages speak Spanish; services/cloud-waitlist.ts). German stays the default. The legal documents stay German (cloud-legal.ts).
 */

export type PageLang = 'de' | 'en';
export const pageLang = (l?: WlLang | string): PageLang => (!l || l === 'de' ? 'de' : 'en');

const LOCALE: Record<PageLang, string> = { de: 'de-DE', en: 'en-IE' };
export const eurIn = (lang: PageLang) => (cents: number) =>
  new Intl.NumberFormat(LOCALE[lang], { style: 'currency', currency: 'EUR', minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(cents / 100);
export const numIn = (lang: PageLang) => (n: number) => n.toLocaleString(LOCALE[lang]);

/** Plan names, taglines and highlights in English (German: services/cloud.ts PLAN_INFO). */
export const PLAN_EN: Record<PlanKey, { name: string; tagline: string; highlights: string[] }> = {
  solo: {
    name: 'Cloud Solo',
    tagline: 'Just for you: one person, unlimited contacts, funnels and workflows.',
    highlights: ['1 user', 'Every feature except white-label and client accounts', 'Unlimited contacts, funnels and workflows', 'Export your data any time'],
  },
  team: {
    name: 'Cloud Team & Company',
    tagline: 'For teams and companies: unlimited users, one price per company.',
    highlights: ['Unlimited users – no per-seat fee', 'Every feature except white-label and client accounts', 'Unlimited contacts, funnels and workflows', 'Export your data any time'],
  },
  agency: {
    name: 'Cloud Agency',
    tagline: 'White-label for agencies: your brand instead of ours, client accounts at no extra cost.',
    highlights: ['White-label: your name, logo and colours', 'Your own login domain and domains for your clients', 'Installable app with your name and icon', 'Unlimited users and client sub-accounts', 'Every feature – nothing locked'],
  },
};

export const FAIR_EN = { emails: 'E-mails per month', sms: 'SMS per month included', ai: 'AI calls per month included', storage_mb: 'Media storage' } as const;

/** Area names of the "all features" grid in English (German: core/permissions.ts). */
export const AREA_EN: Record<string, string> = {
  dashboard: 'Dashboard',
  conversations: 'Conversations',
  calendars: 'Calendars',
  contacts: 'Contacts',
  tasks: 'Tasks & projects',
  opportunities: 'Opportunities',
  campaigns: 'Campaigns & templates',
  workflows: 'Automations',
  funnels: 'Funnels & websites',
  courses: 'Courses & membership area',
  forms: 'Forms',
  payments: 'Invoices & products',
  reviews: 'Reviews',
  social: 'Social Planner',
  helpdesk: 'Service',
  canvas: 'Canvas',
  accounting: 'Accounting',
  inventory: 'Inventory & purchasing',
  personal: 'HR',
  wiki: 'Wiki & documents',
  teamchat: 'Team chat',
  office: 'Office',
  settings: 'Sub-account settings',
};

interface Faq {
  q: string;
  a: string;
}

/** Everything the two pages say. Functions take the values they mention; HTML-safe strings are marked `Html`. */
export interface PagesText {
  vat: { net: string; gross: string };
  unlimited: string;
  perMonth: string;
  monthly: string;
  yearly: string;
  billing: string;
  atCost: string;
  // pricing
  trialCta: (days: number) => string;
  startNow: string;
  trialNoteCard: string;
  trialNoteNoCard: string;
  cancelAny: string;
  joinWaitlist: string;
  notBookable: string;
  paused: string;
  soon: string;
  popular: string;
  planned: string;
  plannedPrice: string;
  cancelMonthly: string;
  perYear: string;
  taxWl: (note: string) => string;
  taxNet: (stripeTax: boolean) => string;
  taxGross: string;
  heroSoonHtml: string;
  selfHostFree: string;
  faqH: string;
  faqWl: (o: { consentLabel: boolean; support: string }) => Faq[];
  faqOpen: (o: { trialDays: number; card: boolean; net: boolean }) => Faq[];
  titleWl: string;
  titleOpen: string;
  descWl: string;
  descOpen: string;
  heroH1: string;
  heroP: string;
  chips: string[];
  chipNote: string;
  plansAria: (wl: boolean) => string;
  wlH: (wl: boolean) => string;
  wlLead: (wl: boolean) => string;
  wlGridHtml: string;
  wlSaas: string;
  selfH: (wl: boolean) => string;
  selfP: (wl: boolean) => string;
  selfBtn: (wl: boolean) => string;
  allH: string;
  allLeadHtml: (maxClients: string) => string;
  fairH: (wl: boolean) => string;
  fairLead: string;
  // cloud or self-hosted
  chooseH: string;
  chooseLead: string;
  chooseLeadWl: string;
  cloudTicks: (hosting: string) => string[];
  cloudTicksWl: (hosting: string) => string[];
  selfTicks: string[];
  cloudH: string;
  cloudPlannedH: string;
  selfHostH: string;
  cloudVerdict: string;
  selfVerdict: string;
  availableToday: string;
  notBookableYet: string;
  guide: string;
  switchNote: string;
  // signup
  closedTitle: string;
  closedText: string;
  toPricing: string;
  users1: string;
  usersN: string;
  perYearShort: string;
  submitPay: string;
  submitTrial: (days: number) => string;
  signupTitle: string;
  signupSub: (o: { trialDays: number; card: boolean }) => string;
  canceledNote: string;
  company: string;
  vatId: string;
  b2bConfirm: string;
  yourName: string;
  email: string;
  password: string;
  couponQ: string;
  coupon: string;
  agbHtml: (link: (doc: 'agb' | 'avv' | 'datenschutz', label: string) => string) => string;
  avvHtml: (link: (doc: 'agb' | 'avv' | 'datenschutz', label: string) => string) => string;
  privacyHtml: (link: (doc: 'agb' | 'avv' | 'datenschutz', label: string) => string) => string;
  legalGerman: string;
  or: string;
  google: string;
  noCookies: string;
  nextH: string;
  nextSteps: (o: { google: boolean; instant: boolean }) => string[];
  haveAccount: string;
  toSignIn: string;
}

export const PAGES_TEXT: Record<PageLang, PagesText> = {
  de: {
    vat: { net: 'zzgl. USt.', gross: 'inkl. USt.' },
    unlimited: 'unbegrenzt',
    perMonth: ' / Monat',
    monthly: 'Monatlich',
    yearly: 'Jährlich',
    billing: 'Abrechnung',
    atCost: 'zum Selbstkostenpreis',
    trialCta: (d) => `${d} Tage kostenlos testen`,
    startNow: 'Jetzt starten',
    trialNoteCard: 'Zahlungsmittel nötig, erst nach der Testphase wird abgebucht.',
    trialNoteNoCard: 'Ohne Zahlungsmittel testen.',
    cancelAny: 'Jederzeit kündbar.',
    joinWaitlist: 'Auf die Warteliste',
    notBookable: 'Noch nicht buchbar – wir melden uns zum Start.',
    paused: 'Neue Anmeldungen sind gerade pausiert.',
    soon: 'Bald verfügbar',
    popular: 'Beliebt',
    planned: 'voraussichtlich',
    plannedPrice: 'geplanter Preis',
    cancelMonthly: 'monatlich kündbar',
    perYear: 'pro Jahr',
    taxWl: (note) =>
      `Geplante Preise${note === 'net' ? ', netto zzgl. gesetzlicher Umsatzsteuer' : note === 'gross' ? ' inklusive Umsatzsteuer' : ''}. Noch nicht buchbar – es gibt noch keine Konten und keine Zahlungen.`,
    taxNet: (st) =>
      `Alle Preise netto zzgl. gesetzlicher Umsatzsteuer.${st ? ' Die Steuer berechnet Stripe Tax beim Bezahlen nach deinem Land; Unternehmen in der EU mit USt-IdNr. zahlen im Reverse-Charge-Verfahren.' : ''}`,
    taxGross: 'Alle Preise inklusive Umsatzsteuer.',
    heroSoonHtml: '<strong>Bald verfügbar.</strong> Die gehostete Cloud ist in Vorbereitung: Konten und Zahlungen gibt es noch nicht. Die Tarife und Preise unten sind geplant.',
    selfHostFree: 'Kostenlos selbst hosten',
    faqH: 'Häufige Fragen',
    faqWl: (o) => [
      { q: 'Wann startet die Cloud?', a: 'Wir bereiten sie gerade vor; einen festen Termin gibt es noch nicht. Wer auf der Warteliste steht, erfährt es zuerst.' },
      {
        q: 'Was passiert mit meinem Eintrag auf der Warteliste?',
        a: `${o.consentLabel ? 'Wir verwenden deine Angaben so, wie es die Einwilligung im Formular beschreibt.' : 'Wir speichern deine E-Mail-Adresse und – wenn du sie angibst – deinen Namen und Tarifwunsch, nur um dich zum Start zu informieren. Kein Newsletter, keine Werbung.'} Austragen kannst du dich jederzeit${o.support ? ` per E-Mail an ${o.support}` : ''}.`,
      },
      { q: 'Kann ich schon heute loslegen?', a: 'Ja – selbst gehostet, kostenlos und mit allen Funktionen. Du brauchst einen Server mit Docker und eine Domain; die Anleitung führt dich durch.' },
      { q: 'Sind die Preise schon fest?', a: 'Es sind die geplanten Preise. Bevor du etwas bezahlst, siehst du den endgültigen Preis und die Bedingungen.' },
      { q: 'Was kostet jeder weitere Nutzer?', a: 'Selbst gehostet nichts. Auch die geplanten Tarife Cloud Team & Company und Cloud Agentur sollen unbegrenzt Nutzer zum gleichen Preis haben.' },
    ],
    faqOpen: (o) => [
      { q: 'Gibt es eine Mindestlaufzeit?', a: 'Nein. Du kannst jederzeit zum Ende des bezahlten Zeitraums kündigen – mit einem Klick im Konto.' },
      { q: 'Was kostet jeder weitere Nutzer?', a: 'Nichts. Cloud Team & Company und Cloud Agentur haben unbegrenzt Nutzer zum gleichen Preis. Cloud Solo ist für eine Person gedacht.' },
      { q: 'Kann ich meine Daten mitnehmen?', a: 'Jederzeit: Im Konto exportierst du alles als ZIP (JSON und CSV, dazu deine Dateien). Und weil die Software Open Source ist, kannst du sie auch selbst betreiben.' },
      {
        q: 'Wie läuft die Testphase?',
        a:
          o.trialDays > 0
            ? `${o.trialDays} Tage mit allen Funktionen. ${o.card ? 'Du hinterlegst ein Zahlungsmittel, abgebucht wird erst nach der Testphase.' : 'Du brauchst dafür kein Zahlungsmittel; danach wählst du Tarif und Zahlungsart.'}`
            : 'Du startest direkt mit dem Tarif deiner Wahl.',
      },
      {
        q: 'Wie bezahle ich?',
        a: `Über Stripe: Karte, SEPA-Lastschrift und weitere Zahlungsarten. ${o.net ? 'Die Preise sind netto; die Umsatzsteuer kommt beim Bezahlen dazu. ' : ''}Rechnungen mit Umsatzsteuer findest du jederzeit im Konto; Unternehmen in der EU können ihre USt-ID angeben.`,
      },
      { q: 'Was passiert, wenn eine Zahlung scheitert?', a: 'Du bekommst eine Nachricht und eine Kulanzzeit. Danach wird das Konto schreibgeschützt – deine Daten bleiben lesbar und exportierbar. Erst viel später werden sie nach Ankündigung gelöscht.' },
    ],
    titleWl: 'Cloud – bald verfügbar',
    titleOpen: 'Preise',
    descWl: 'Die gehostete Cloud ist geplant: alle Funktionen in jedem Tarif, keine Gebühr pro Nutzer. Trag dich auf die Warteliste ein – selbst hosten ist kostenlos.',
    descOpen: 'Alle Funktionen in jedem Tarif, keine Gebühr pro Nutzer. Solo, Team & Company und Agentur mit White-Label.',
    heroH1: 'Software, die sich an dich anpasst. Nicht andersrum.',
    heroP: 'CRM, Postfach, Funnels, Automationen, KI und Büro-Werkzeuge in einer Anwendung – zu einem fairen Preis pro Firma, nicht pro Platz.',
    chips: ['Alle Funktionen in jedem Tarif', 'Keine Gebühr pro Nutzer', 'Kein Kontakt-Limit', 'Datenexport jederzeit', 'Open Source'],
    chipNote: 'White-Label und Kunden-Accounts nur im Tarif Cloud Agentur.',
    plansAria: (wl) => (wl ? 'Geplante Tarife' : 'Tarife'),
    wlH: (wl) => `White-Label im Tarif Cloud Agentur${wl ? ' (geplant)' : ''}`,
    wlLead: (wl) =>
      wl
        ? 'Deine Kunden sehen deine Marke, nicht unsere – ohne Aufpreis pro Kunde. Selbst gehostet gibt es White-Label schon heute, kostenlos.'
        : 'Deine Kunden sehen deine Marke, nicht unsere. Alles inklusive, ohne Aufpreis pro Kunde.',
    wlGridHtml:
      '<li><strong>Dein Name, Logo und deine Farben</strong> im Login, in der App und im Browser-Tab</li><li><strong>Eigene Login-Domain</strong> für dich und <strong>eigene Domains</strong> für jeden Kunden – das Zertifikat kommt von selbst</li><li><strong>Installierbare App mit deinem Namen und Icon</strong> (Web-App für Android, iPhone und iPad); eine eigene Android-APK baust du mit der dokumentierten Anleitung selbst</li><li><strong>Kunden-Sub-Accounts</strong> für deine Kunden, getrennt voneinander, mit eigenen Logins</li>',
    wlSaas: 'Weiterverkaufen mit eigenen Tarifen und eigenem Stripe-Konto (SaaS-Modus) gehört zum selbst gehosteten Betrieb und ist in der Cloud nicht enthalten.',
    selfH: (wl) => (wl ? 'Heute schon loslegen: selbst hosten, 0 €' : 'Selbst hosten: 0 €'),
    selfP: (wl) =>
      `Dieselbe Software, alle Funktionen, auf deinem eigenen Server – Open Source unter AGPL. ${wl ? 'Das geht schon heute, ohne Warteliste.' : 'Wenn du die Technik lieber selbst betreibst, bist du hier nicht verpflichtet.'}`,
    selfBtn: (wl) => (wl ? 'Kostenlos selbst hosten' : 'Zur Anleitung'),
    allH: 'Alle Funktionen in jedem Tarif',
    allLeadHtml: (max) =>
      `Kein Tarif sperrt einen Bereich – einzige Ausnahme: White-Label und Kunden-Accounts gibt es nur im Tarif Cloud Agentur. Der Unterschied: Cloud Solo ist für eine Person, Cloud Team &amp; Company für beliebig viele Nutzer, Cloud Agentur kommt mit White-Label und Kunden-Accounts${max ? ` (bis ${max})` : ' ohne Aufpreis'}.`,
    fairH: (wl) => (wl ? 'Fair Use – die geplanten Grenzen' : 'Fair Use – transparent'),
    fairLead:
      'Teure Ressourcen haben großzügige Grenzen, damit wenige Vielnutzer nicht alle anderen bezahlen lassen. Das sind Grenzen für Verbrauch, keine gesperrten Funktionen. Mit eigenem KI-Schlüssel (BYOK) rechnest du KI direkt mit deinem Anbieter ab. Die Zahlen gelten pro Sub-Account und Monat.',
    chooseH: 'Cloud oder selbst hosten?',
    chooseLead: 'Dieselbe Software, alle Funktionen. Der Unterschied ist, wer den Server betreibt.',
    chooseLeadWl: 'Dieselbe Software, alle Funktionen. Selbst hosten geht heute schon – die Cloud ist geplant.',
    cloudTicks: (hosting) => [
      'In wenigen Minuten startklar – ohne Server, Docker oder Linux-Kenntnisse.',
      'Updates und Sicherheits-Patches spielen wir ein.',
      'Tägliche Server-Backups; deinen Datenexport (ZIP) machst du jederzeit selbst.',
      'TLS-Zertifikate und Betrieb übernehmen wir; eigene Domains im Tarif Cloud Agentur.',
      `${hosting ? `Gehostet bei ${hosting}. ` : ''}Den Auftragsverarbeitungsvertrag (AVV) schließt du bei der Anmeldung ab und lädst ihn als PDF.`,
      'Keine Grenzen für Kontakte, Funnels und Workflows (Fair Use für E-Mails, KI und Speicher).',
      'Tarif Cloud Agentur: White-Label und Kunden-Sub-Accounts.',
    ],
    cloudTicksWl: (hosting) => [
      'Startklar ohne Server, Docker oder Linux-Kenntnisse.',
      'Updates, Sicherheits-Patches, Server-Backups und TLS-Zertifikate übernimmt der Betrieb.',
      `${hosting ? `Geplanter Standort: ${hosting}. ` : ''}Mit Auftragsverarbeitungsvertrag (AVV).`,
      'Keine Grenzen für Kontakte, Funnels und Workflows (Fair Use für E-Mails, KI und Speicher).',
      'Tarif Cloud Agentur: White-Label und Kunden-Sub-Accounts.',
    ],
    selfTicks: [
      'Volle Kontrolle: dein Server, deine Daten, deine Regeln.',
      '0 € ohne Grenzen, mit dem ganzen Quellcode (AGPL) – anpassbar bis ins Letzte.',
      'Inklusive SaaS-Modus: Sub-Accounts mit eigenen Tarifen über dein Stripe verkaufen.',
      'Updates, Backups, Sicherheit, TLS und E-Mail-Zustellbarkeit liegen bei dir – mit Anleitungen.',
      'Hilfe aus der Community.',
    ],
    cloudH: 'Cloud',
    cloudPlannedH: 'Cloud (geplant)',
    selfHostH: 'Selbst hosten · 0 €',
    cloudVerdict: 'Für alle, die arbeiten wollen statt Server zu pflegen.',
    selfVerdict: 'Für alle, die ihren Server selbst betreiben wollen – oder müssen.',
    availableToday: 'Heute verfügbar.',
    notBookableYet: 'Noch nicht buchbar.',
    guide: 'Zur Anleitung',
    switchNote:
      'Wechseln: Aus der Cloud exportierst du jederzeit alles als ZIP (JSON, CSV und Dateien); Kontakte liest der CSV-Import wieder ein. Einen kompletten Umzug zwischen Cloud und eigenem Server auf Knopfdruck gibt es noch nicht.',
    closedTitle: 'Anmeldung pausiert',
    closedText: 'Neue Konten können gerade nicht online angelegt werden. Bitte versuche es später noch einmal.',
    toPricing: 'Zu den Preisen',
    users1: '1 Nutzer',
    usersN: 'Unbegrenzt Nutzer',
    perYearShort: 'jährlich',
    submitPay: 'Weiter zur Zahlung',
    submitTrial: (d) => `${d} Tage kostenlos testen`,
    signupTitle: 'Konto anlegen',
    signupSub: (o) => `${o.trialDays > 0 ? `${o.trialDays} Tage kostenlos testen – ${o.card ? 'abgebucht wird erst danach' : 'ohne Zahlungsmittel'}.` : 'Du startest direkt mit dem gewählten Tarif.'} Jederzeit kündbar.`,
    canceledNote: 'Die Zahlung wurde abgebrochen. Du kannst es jederzeit noch einmal versuchen – dein Konto wurde nicht angelegt.',
    company: 'Firmenname',
    vatId: 'USt-IdNr. (falls vorhanden)',
    b2bConfirm: 'Ich bestelle als Unternehmen (§ 14 BGB). Das Angebot richtet sich nur an Unternehmen, nicht an Verbraucher.',
    yourName: 'Dein Name',
    email: 'E-Mail (dein Login)',
    password: 'Passwort (mindestens 8 Zeichen)',
    couponQ: 'Gutscheincode?',
    coupon: 'Gutscheincode',
    agbHtml: (l) => `Ich akzeptiere die ${l('agb', 'AGB')}.`,
    avvHtml: (l) => `Ich schließe den ${l('avv', 'Auftragsverarbeitungsvertrag (AVV)')} ab.`,
    privacyHtml: (l) => `Ich habe die ${l('datenschutz', 'Datenschutzerklärung')} gelesen.`,
    legalGerman: '',
    or: 'oder',
    google: 'Mit Google fortfahren',
    noCookies: 'Keine Cookies, kein Tracking auf dieser Seite.',
    nextH: 'So geht es weiter',
    nextSteps: (o) => [
      `Du bestätigst deine E-Mail-Adresse${o.google ? ' (mit Google entfällt das)' : ''}.`,
      o.instant ? 'Dein Konto ist sofort bereit.' : 'Du gibst bei Stripe dein Zahlungsmittel an.',
      'Dein Konto wird eingerichtet – Pipeline und Vorlagen sind schon da.',
      'Du arbeitest sofort weiter, im Browser oder in der Android-App.',
    ],
    haveAccount: 'Schon ein Konto?',
    toSignIn: 'Zur Anmeldung',
  },
  en: {
    vat: { net: 'excl. VAT', gross: 'incl. VAT' },
    unlimited: 'unlimited',
    perMonth: ' / month',
    monthly: 'Monthly',
    yearly: 'Yearly',
    billing: 'Billing',
    atCost: 'at cost',
    trialCta: (d) => `Try free for ${d} days`,
    startNow: 'Start now',
    trialNoteCard: 'Payment method required; you are only charged after the trial.',
    trialNoteNoCard: 'Try without a payment method.',
    cancelAny: 'Cancel any time.',
    joinWaitlist: 'Join the waitlist',
    notBookable: 'Not available yet – we will let you know at launch.',
    paused: 'New sign-ups are paused right now.',
    soon: 'Coming soon',
    popular: 'Popular',
    planned: 'planned',
    plannedPrice: 'planned price',
    cancelMonthly: 'cancel monthly',
    perYear: 'per year',
    taxWl: (note) =>
      `Planned prices${note === 'net' ? ', net plus statutory VAT' : note === 'gross' ? ' including VAT' : ''}. Not available yet – there are no accounts and no payments yet.`,
    taxNet: (st) =>
      `All prices net plus statutory VAT.${st ? ' Stripe Tax calculates the tax for your country at checkout; businesses in the EU with a VAT ID pay under the reverse-charge procedure.' : ''}`,
    taxGross: 'All prices include VAT.',
    heroSoonHtml: '<strong>Coming soon.</strong> The hosted cloud is being prepared: there are no accounts or payments yet. The plans and prices below are planned.',
    selfHostFree: 'Self-host for free',
    faqH: 'Frequently asked questions',
    faqWl: (o) => [
      { q: 'When does the cloud launch?', a: 'We are preparing it now; there is no fixed date yet. People on the waitlist hear first.' },
      {
        q: 'What happens to my waitlist entry?',
        a: `${o.consentLabel ? 'We use your details as the consent in the form describes.' : 'We store your e-mail address and – if you give them – your name and preferred plan, only to tell you about the launch. No newsletter, no marketing.'} You can leave any time${o.support ? ` by e-mailing ${o.support}` : ''}.`,
      },
      { q: 'Can I start today?', a: 'Yes – self-hosted, free and with every feature. You need a server with Docker and a domain; the guide walks you through it.' },
      { q: 'Are the prices final?', a: 'These are the planned prices. Before you pay anything you see the final price and terms.' },
      { q: 'What does each extra user cost?', a: 'Nothing when self-hosted. The planned Cloud Team & Company and Cloud Agency plans are also meant to have unlimited users at the same price.' },
    ],
    faqOpen: (o) => [
      { q: 'Is there a minimum term?', a: 'No. You can cancel any time to the end of the paid period – with one click in your account.' },
      { q: 'What does each extra user cost?', a: 'Nothing. Cloud Team & Company and Cloud Agency have unlimited users at the same price. Cloud Solo is meant for one person.' },
      { q: 'Can I take my data with me?', a: 'Any time: in your account you export everything as a ZIP (JSON and CSV, plus your files). And because the software is open source, you can also run it yourself.' },
      {
        q: 'How does the trial work?',
        a:
          o.trialDays > 0
            ? `${o.trialDays} days with every feature. ${o.card ? 'You add a payment method; you are only charged after the trial.' : 'You do not need a payment method; afterwards you choose a plan and how to pay.'}`
            : 'You start straight away with the plan you choose.',
      },
      {
        q: 'How do I pay?',
        a: `Through Stripe: card, SEPA direct debit and other methods. ${o.net ? 'Prices are net; VAT is added at checkout. ' : ''}Invoices with VAT are always in your account; businesses in the EU can enter their VAT ID.`,
      },
      { q: 'What happens if a payment fails?', a: 'You get a message and a grace period. After that the account becomes read-only – your data stays readable and exportable. It is only deleted much later, after notice.' },
    ],
    titleWl: 'Cloud – coming soon',
    titleOpen: 'Pricing',
    descWl: 'The hosted cloud is planned: every feature in every plan, no per-user fee. Join the waitlist – self-hosting is free.',
    descOpen: 'Every feature in every plan, no per-user fee. Solo, Team & Company and Agency with white-label.',
    heroH1: 'Software that adapts to you. Not the other way round.',
    heroP: 'CRM, inbox, funnels, automations, AI and office tools in one app – at a fair price per company, not per seat.',
    chips: ['Every feature in every plan', 'No per-user fee', 'No contact limit', 'Export your data any time', 'Open source'],
    chipNote: 'White-label and client accounts only in the Cloud Agency plan.',
    plansAria: (wl) => (wl ? 'Planned plans' : 'Plans'),
    wlH: (wl) => `White-label in the Cloud Agency plan${wl ? ' (planned)' : ''}`,
    wlLead: (wl) =>
      wl
        ? 'Your clients see your brand, not ours – with no extra cost per client. Self-hosted, white-label is available today, for free.'
        : 'Your clients see your brand, not ours. Everything included, no extra cost per client.',
    wlGridHtml:
      '<li><strong>Your name, logo and colours</strong> on the login, in the app and in the browser tab</li><li><strong>Your own login domain</strong> and <strong>your own domains</strong> for every client – the certificate comes by itself</li><li><strong>Installable app with your name and icon</strong> (web app for Android, iPhone and iPad); you can build your own Android APK with the documented guide</li><li><strong>Client sub-accounts</strong> for your clients, separate from each other, with their own logins</li>',
    wlSaas: 'Reselling with your own plans and your own Stripe account (SaaS mode) is part of self-hosting and not included in the cloud.',
    selfH: (wl) => (wl ? 'Start today: self-host for €0' : 'Self-host: €0'),
    selfP: (wl) =>
      `The same software, every feature, on your own server – open source under the AGPL. ${wl ? 'That works today, no waitlist.' : 'If you would rather run the technology yourself, nothing holds you here.'}`,
    selfBtn: (wl) => (wl ? 'Self-host for free' : 'Read the guide'),
    allH: 'Every feature in every plan',
    allLeadHtml: (max) =>
      `No plan locks an area – the only exception: white-label and client accounts are only in the Cloud Agency plan. The difference: Cloud Solo is for one person, Cloud Team &amp; Company for any number of users, Cloud Agency comes with white-label and client accounts${max ? ` (up to ${max})` : ' at no extra cost'}.`,
    fairH: (wl) => (wl ? 'Fair use – the planned limits' : 'Fair use – transparent'),
    fairLead:
      'Expensive resources have generous limits so a few heavy users do not make everyone else pay. These are limits on usage, not locked features. With your own AI key (BYOK) you pay for AI directly with your provider. The numbers are per sub-account and month.',
    chooseH: 'Cloud or self-hosted?',
    chooseLead: 'The same software, every feature. The difference is who runs the server.',
    chooseLeadWl: 'The same software, every feature. Self-hosting works today – the cloud is planned.',
    cloudTicks: (hosting) => [
      'Ready in minutes – no server, Docker or Linux skills needed.',
      'We install updates and security patches.',
      'Daily server backups; you can export your data (ZIP) yourself any time.',
      'We handle TLS certificates and operations; your own domains in the Cloud Agency plan.',
      `${hosting ? `Hosted by ${hosting}. ` : ''}You sign the data processing agreement (DPA) when you sign up and can download it as a PDF.`,
      'No limits on contacts, funnels and workflows (fair use for e-mail, AI and storage).',
      'Cloud Agency plan: white-label and client sub-accounts.',
    ],
    cloudTicksWl: (hosting) => [
      'Ready without a server, Docker or Linux skills.',
      'Updates, security patches, server backups and TLS certificates are handled for you.',
      `${hosting ? `Planned location: ${hosting}. ` : ''}With a data processing agreement (DPA).`,
      'No limits on contacts, funnels and workflows (fair use for e-mail, AI and storage).',
      'Cloud Agency plan: white-label and client sub-accounts.',
    ],
    selfTicks: [
      'Full control: your server, your data, your rules.',
      '€0 without limits, with the full source code (AGPL) – adaptable down to the last detail.',
      'SaaS mode included: sell sub-accounts with your own plans through your Stripe.',
      'Updates, backups, security, TLS and e-mail deliverability are up to you – with guides.',
      'Help from the community.',
    ],
    cloudH: 'Cloud',
    cloudPlannedH: 'Cloud (planned)',
    selfHostH: 'Self-hosted · €0',
    cloudVerdict: 'For everyone who would rather work than look after servers.',
    selfVerdict: 'For everyone who wants – or needs – to run their own server.',
    availableToday: 'Available today.',
    notBookableYet: 'Not available yet.',
    guide: 'Read the guide',
    switchNote:
      'Switching: you can export everything from the cloud as a ZIP any time (JSON, CSV and files); the CSV import reads contacts back in. A one-click move of everything between the cloud and your own server does not exist yet.',
    closedTitle: 'Sign-ups paused',
    closedText: 'New accounts cannot be created online right now. Please try again later.',
    toPricing: 'See pricing',
    users1: '1 user',
    usersN: 'Unlimited users',
    perYearShort: 'per year',
    submitPay: 'Continue to payment',
    submitTrial: (d) => `Try free for ${d} days`,
    signupTitle: 'Create your account',
    signupSub: (o) => `${o.trialDays > 0 ? `Try free for ${o.trialDays} days – ${o.card ? 'you are only charged afterwards' : 'no payment method needed'}.` : 'You start straight away with the plan you choose.'} Cancel any time.`,
    canceledNote: 'The payment was cancelled. You can try again any time – your account was not created.',
    company: 'Company name',
    vatId: 'VAT ID (if you have one)',
    b2bConfirm: 'I am ordering as a business. The offer is only for businesses, not for consumers.',
    yourName: 'Your name',
    email: 'E-mail (your login)',
    password: 'Password (at least 8 characters)',
    couponQ: 'Coupon code?',
    coupon: 'Coupon code',
    agbHtml: (l) => `I accept the ${l('agb', 'terms and conditions')}.`,
    avvHtml: (l) => `I agree to the ${l('avv', 'data processing agreement (DPA)')}.`,
    privacyHtml: (l) => `I have read the ${l('datenschutz', 'privacy policy')}.`,
    legalGerman: 'The terms, the DPA and the privacy policy are in German; the German version is binding.',
    or: 'or',
    google: 'Continue with Google',
    noCookies: 'No cookies, no tracking on this page.',
    nextH: 'What happens next',
    nextSteps: (o) => [
      `You confirm your e-mail address${o.google ? ' (not needed with Google)' : ''}.`,
      o.instant ? 'Your account is ready straight away.' : 'You enter your payment method at Stripe.',
      'Your account is set up – pipeline and templates are already there.',
      'You get to work straight away, in the browser or in the Android app.',
    ],
    haveAccount: 'Already have an account?',
    toSignIn: 'Sign in',
  },
};
