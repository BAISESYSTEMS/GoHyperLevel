/**
 * Launch landing page: every visible text in German and English. `Copy` is one interface, so a missing English (or German)
 * text is a type error – the landing page's own translation check. `{b}` is the product name (agency branding, see
 * modules/landing.ts). Claims here must be backed by the code or a dated source (docs/landing.md lists them).
 */

import { fromPacks } from './landing/index.js';
import type { Lang } from './landing/langs.js';

export type { Lang };

export interface Copy {
  lang: Lang;
  locale: string;
  title: string;
  description: string;
  nav: { agents: string; why: string; features: string; academy: string; calc: string; compare: string; pricing: string; faq: string; menu: string; language: string; skip: string; login: string };
  /** `h1` leads into the `rotate` words (one at a time, in the accent colour); `h1Tail`, who it is for, is a smaller line below. */
  hero: { eyebrow: string; h1: string; rotate: string[]; h1Tail: string; sub: string; subStrong: string; badges: string[]; ctaDemo: string; ctaSelf: string; ctaCloud: string; star: string; starCount: (n: string) => string; mockLabel: string };
  ai: { h2: string; lead: string; items: [string, string][]; tools: (n: string) => string; toolsNote: string; snippetLabel: string; snippetNote: string; docs: string };
  proof: { title: string; tools: string; triggers: string; actions: string; integrations: string; tests: string; note: string };
  calc: {
    h2: string;
    lead: string;
    modes: string;
    modeMix: string;
    modeHl: string;
    mixLead: string;
    mixTools: string;
    mixPerSeat: string;
    resultMix: (eur: string, n: number | string) => string;
    mixFoot: (date: string, rate: string) => string;
    plan: string;
    plans: { starter: string; unlimited: string; pro: string };
    subs: string;
    wlApp: string;
    wlAppHint: string;
    hosting: string;
    self: string;
    cloud: string;
    submit: string;
    resultHl: (usd: string, plan: string) => string;
    resultUs: (what: string) => string;
    save: (eur: string) => string;
    bumped: string;
    saasSelf: string;
    ourPlan: { self: string; solo: string; team: string; agency: string };
    perMonth: string;
    perYear: string;
    share: string;
    shareText: (eur: string) => string;
    foot: (date: string, rate: string) => string;
  };
  /** The automation card names the live counts of workflow triggers and actions. */
  features: { h2: string; lead: string; items: (n: { triggers: string; actions: string }) => [string, string][]; more: string };
  dach: { h2: string; lead: string; items: [string, string][] };
  move: { h2: string; lead: string; steps: [string, string][]; note: string };
  vsHl: { h2: string; lead: string; colFeature: string; colHl: string; colUs: string; rows: [string, string, string][]; foot: (date: string) => string; appNote: string };
  hlPage: { title: string; description: string; h1: string; lead: string; message: string; messageNote: string; factsH2: string; facts: string[]; importH2: string; cta: string };
  disclaimer: (date: string) => string;
  matrix: { h2: string; lead: string; all: string; asOf: (d: string) => string; sources: string; yes: string; partial: string; no: string; addon: string; unlisted: string; from: string; empty: string; vendorCol: string; pageTitle: string; pageLead: string; priceRow: string; ourPrice: string; priceNote: string; notes: string; more: string; hlMore: string; whyH2: string; whyLead: string };
  choose: { h2: string; lead: string; cloud: { title: string; price: string; items: string[]; verdict: string }; self: { title: string; price: string; items: string[]; verdict: string }; switch: string };
  stack: { h2: string; lead: string; colFeature: string; colReplaces: string; colPrice: string; included: string; partial: string; unique: string; from: string; total: string; totalUs: string; totalUsNote: string; totalCloud: string; perMonth: string; noPrice: string; onRequest: string; about: string; cheapest: string; fullOnly: (rows: number, eur: string) => string; notCounted: string; usage: string; foot: (date: string, priced: number, rows: number) => string; noConversion: string; converted: (rate: string, source: string) => string };
  pricing: {
    h2: string;
    lead: string;
    self: { name: string; price: string; tag: string; items: string[]; cta: string };
    solo: { name: string; tag: string; items: string[] };
    team: { name: string; tag: string; items: string[] };
    agency: { name: string; tag: string; badge: string; items: string[] };
    perMonth: string;
    yearly: (eur: string) => string;
    vat: string;
    allFeatures: string;
    ctaCloud: string;
  };
  wl: { h2: string; lead: string; items: [string, string][]; saas: string; appsLink: string };
  apps: {
    h2: string;
    lead: string;
    android: { title: string; sub: (v: string, mb: string) => string; subNone: string; button: string; sha: string; qr: string; steps: string[]; firstStart: string; none: string };
    ios: { title: string; sub: string; button: string; qr: string; steps: string[]; works: string; worksItems: string[]; note: string };
    xr: { title: string; sub: string; text: string; more: string; docs: string };
    agency: string;
  };
  install: { h2: string; lead: string; copy: string; copied: string; github: string; docs: string; note: string };
  faq: { h2: string; items: [string, string][] };
  foot: { imprint: string; privacy: string; source: string; robot: string; madeIn: string; noTracking: string };
}

const de: Copy = {
  lang: 'de',
  locale: 'de-DE',
  title: '{b} – das freie Open-Source-Wachstums-Betriebssystem: CRM, Funnels, Automationen, KI-Agenten',
  description: 'Das freie Open-Source-Wachstums-Betriebssystem für agentische Solopreneure, Agenturen, kleine Unternehmen und Startups: CRM, Funnels, Postfach, Automationen und ein KI-Business-Developer. Selbst gehostet kostenlos (AGPL), Cloud ab 49,99 € im Monat – ohne Gebühr pro Nutzer.',
  nav: { agents: 'Agenten', why: 'Warum {b}', features: 'Funktionen', academy: 'Akademie', calc: 'Rechner', compare: 'Vergleich', pricing: 'Preise', faq: 'FAQ', menu: 'Hauptmenü', language: 'Sprache', skip: 'Zum Inhalt springen', login: 'Anmelden' },
  hero: {
    eyebrow: 'Open Source · Selbst gehostet kostenlos · Cloud ab 49,99 €',
    h1: 'Deine Plattform für',
    rotate: ['KI-Agenten', 'Vertrieb & CRM', 'Funnels & Websites', 'E-Mail-Marketing', 'Online-Kurse', 'Terminbuchung', 'Rechnungen'],
    h1Tail: 'für agentische Solopreneure, Agenturen, kleine Unternehmen und Startups',
    sub: 'Deine KI-Agenten lesen am Morgen deine Zahlen, finden den vergessenen Deal und bereiten das Nachfassen vor. Du bestätigst mit einem Klick.',
    subStrong: 'Eine einzige Quelle der Wahrheit – deine.',
    badges: ['Open Source (AGPL)', 'Dein Agent oder AIOS dockt per MCP & REST an', 'Dein Claude- oder ChatGPT-Abo für deine Chats', 'Gehostet in Frankfurt', 'DSGVO'],
    ctaDemo: 'Live-Demo testen',
    ctaSelf: 'Mit 1 Befehl selbst hosten',
    ctaCloud: 'Cloud starten',
    star: 'auf GitHub',
    starCount: (n) => `${n} ${n === '1' ? 'Stern' : 'Sterne'} · öffentlich seit 01.11.2026`,
    mockLabel: 'Echte Bildschirme aus der Demo',
  },
  ai: {
    h2: 'Gebaut für KI-Agenten',
    lead: 'Der eingebaute Agent, deine eigenen Agenten und jedes MCP-Programm arbeiten mit denselben Werkzeugen – mit denselben Rechten und demselben Protokoll wie ein Mensch.',
    items: [
      ['HyperLevel-Agent auf jeder Seite', 'Strg/⌘+J: sucht, fasst zusammen, legt an und ändert mit deinen Rechten. Jeder Schritt als Karte mit Rückgängig; vor dem Senden, Löschen und Bezahlen fragt er.'],
      ['Eigene KI-Mitarbeiter', 'Rolle, Anweisungen, Werkzeuge, Wissen, Zeitpläne und Auto-Antworten im Postfach – oder beschreib den Agenten und lass ihn von der KI als Entwurf bauen.'],
      ['MCP-Server eingebaut', 'Ein Endpunkt /mcp mit OAuth 2.1 (PKCE) oder API-Schlüssel – für Claude, ChatGPT, Codex, Cursor, Hermes und jedes andere MCP-Programm.'],
      ['KI-Schritte in jedem Workflow', 'Einordnen, Daten auslesen, zusammenfassen, übersetzen, Stimmung erkennen, einen Agenten starten, Bilder, Videos und Sprache erzeugen.'],
      ['KI-Telefonagent', 'Nimmt Anrufe an und ruft selbst an (über Twilio), qualifiziert und bucht Termine – mit der Stimme deines eigenen Sprachanbieters.'],
      ['Entwürfe statt Überraschungen', 'Antwort-Entwürfe für E-Mail, SMS und WhatsApp warten im Postfach – du prüfst und sendest mit einem Klick.'],
      ['Jedes Modell, mit Ersatzkette', 'Eigene Schlüssel für jedes Modell (BYOK). Fällt eines aus, versucht der Agent es erneut und nimmt dann das nächste.'],
      ['Dein ChatGPT- oder Claude-Abo', 'Für deine eigenen Chats: Claude Code auf deinem Rechner über die Bridge oder „Mit ChatGPT anmelden“ bei selbst gehosteten Installationen. Automationen nutzen API-Schlüssel.'],
    ],
    tools: (n) => `${n} MCP-Werkzeuge`,
    toolsNote: 'Live gezählt. Jedes Werkzeug geht über die normale REST-API – Rechte, Prüfungen und Protokoll gelten unverändert.',
    snippetLabel: 'Codex oder Claude Code verbinden',
    snippetNote: 'Aus der Doku (docs/ai-tools.md). Ohne Schlüssel melden sich beide per OAuth an.',
    docs: 'Anleitung für alle KI-Werkzeuge',
  },
  proof: { title: 'Gezählt, nicht behauptet', tools: 'MCP-Werkzeuge', triggers: 'Workflow-Auslöser', actions: 'Workflow-Aktionen', integrations: 'Integrationen', tests: 'automatische Tests', note: 'Gezählt im laufenden Code; die Tests im Repository beim Build.' },
  calc: {
    h2: 'Was sparst du?',
    lead: 'Der Link merkt sich dein Ergebnis – teil ihn.',
    modes: 'Vergleichen mit',
    modeMix: 'Typischer Tool-Mix',
    modeHl: 'Von HighLevel',
    mixLead: 'Welche Tools zahlst du heute?',
    mixTools: 'Deine Tools',
    mixPerSeat: 'Preise für einen Nutzer, monatlich; manche Tools kosten je weiterem Nutzer extra.',
    resultMix: (eur, n) => `Deine ${n} Tools: rund ${eur} im Monat`,
    mixFoot: (date, rate) => `Einstiegspreise laut Anbieter-Webseiten, Stand ${date}; Dollar-Preise umgerechnet zum EZB-Referenzkurs (1 € = ${rate} $).`,
    plan: 'Dein HighLevel-Tarif',
    plans: { starter: 'Starter · 97 $ (3 Sub-Accounts)', unlimited: 'Unlimited · 297 $ (unbegrenzt Sub-Accounts)', pro: 'Agency Pro · 497 $ (SaaS-Modus)' },
    subs: 'Sub-Accounts',
    wlApp: 'White-Label-Mobile-App',
    wlAppHint: 'bei HighLevel 497 $ im Monat extra',
    hosting: 'So nutzt du {b}',
    self: 'Selbst gehostet',
    cloud: 'Cloud',
    submit: 'Berechnen',
    resultHl: (usd, plan) => `HighLevel ${plan}: ${usd} im Monat`,
    resultUs: (what) => `{b}: ${what}`,
    save: (eur) => `Du sparst ${eur} im Jahr.`,
    bumped: 'Starter hat nur 3 Sub-Accounts – gerechnet mit Unlimited.',
    saasSelf: 'Den SaaS-Modus (Weiterverkauf mit eigenen Tarifen) gibt es bei uns selbst gehostet, nicht in der Cloud – gerechnet mit 0 €.',
    ourPlan: { self: 'selbst gehostet 0 €', solo: 'Cloud Solo', team: 'Cloud Team & Company', agency: 'Cloud Agentur' },
    perMonth: 'im Monat',
    perYear: 'im Jahr',
    share: 'Ergebnis teilen',
    shareText: (eur) => `Ich spare ${eur} im Jahr mit {b} statt HighLevel – Open Source, selbst gehostet gratis.`,
    foot: (date, rate) => `HighLevel-Listenpreise vom ${date} (gohighlevel.com/pricing), monatlich; umgerechnet zum EZB-Referenzkurs vom ${date} (1 € = ${rate} $). Selbst gehostet zahlst du deinen Server (meist 5–15 € im Monat), keine Lizenz.`,
  },
  features: {
    h2: 'Alles, wofür du sonst fünf Abos bezahlst',
    lead: 'Eine Node-App, eine SQLite-Datei, unbegrenzt Sub-Accounts.',
    items: (n) => [
      ['CRM & Smart Lists', 'Kontakte, Firmen, Deals, eigene Objekte, Lead-Scoring und gespeicherte Listen mit eigenen Spalten – privat oder geteilt.'],
      ['Gemeinsames Postfach', 'E-Mail, SMS, WhatsApp, Messenger, Instagram, Live-Chat und Telefon in einer Liste – mit Zuweisung im Team und KI-Entwürfen.'],
      ['Funnels & Websites', 'Baukasten mit Vorlagen, Blog, A/B-Tests, SEO- und BFSG-Prüfung – oder die Seite beschreiben und die KI entwerfen lassen.'],
      ['Automationen', `${n.triggers} Auslöser und ${n.actions} Aktionen, KI-Schritte, ein visueller Editor, Testläufe und Versionen – oder beschreiben und den KI-Entwurf prüfen.`],
      ['Formulare & Umfragen', 'Eine Frage nach der anderen, Logik-Sprünge, Punkte, Zahlungen – und Felder, die in Kontakt, Firma, Deal oder eigene Objekte schreiben.'],
      ['Kalender & Buchung', 'Buchungsseiten, Team-Kalender mit Round Robin, Zahlung bei Buchung, Serientermine, Leistungsmenü und mehrere Erinnerungen.'],
      ['Vermietung & Event-Tickets', 'Dinge nach Tagen oder Nächten vermieten ohne Überbuchung, Tickets mit bis zu 20 Ticketarten, QR-Code und Check-in.'],
      ['Kurse & Community', 'Mitgliederbereich mit eigenem Video, Quiz und Zertifikaten, eine Community mit bezahlten Stufen, Webinare.'],
      ['Kundenportal', 'Kunden sehen ihre Termine und die Dateien, die du für sie freigibst – und laden auf Wunsch selbst Dokumente hoch.'],
      ['Rechnungen & Buchhaltung light', 'Angebote, Rechnungen mit lückenlosen Nummern, XRechnung und ZUGFeRD, Mahnwesen, SEPA, DATEV-Export.'],
      ['Helpdesk', 'Tickets mit SLAs, Wissensdatenbank und Hilfe-Center, CSAT und NPS.'],
      ['Projekte & Zeit', 'Listen, Boards, Gantt, Zeiterfassung und Stundenzettel, die zum Rechnungsentwurf werden.'],
      ['Living Boards & Canvas', 'Dashboards, die du per Wunsch zusammenstellst, unendliche Whiteboards mit Live-CRM-Karten – und Agenten, die mitzeichnen.'],
      ['Agentur & White-Label', 'Unbegrenzt Sub-Accounts, Kunden-Logins, deine Marke und Domains, Snapshots, SaaS-Modus zum Weiterverkaufen.'],
      ['Telefonie & Voice', 'Browser-Telefon, Telefonmenü und Warteschlangen, Power-Dialer, Gesprächsanalyse und ein KI-Telefonagent.'],
      ['Apps & Anmeldung', 'Android-App mit 13 Widgets, Web-App für iPhone und iPad; Anmeldung mit Google, Microsoft, GitHub, Apple oder Passkey.'],
    ],
    more: 'Alle Funktionen im README',
  },
  dach: {
    h2: 'Dein CRM gehört dir.',
    lead: 'Gebaut für Firmen in Deutschland, Österreich und der Schweiz.',
    items: [
      ['DSGVO', 'Einwilligungs-Nachweis, Double-Opt-in, Auskunft und Löschung auf Knopfdruck, AVV-Vorlage.'],
      ['GoBD-orientiert', 'Lückenlose Rechnungsnummern, festgeschriebene Rechnungen, Audit-Log, Belegarchiv.'],
      ['XRechnung & ZUGFeRD', 'E-Rechnungen erstellen und eingehende exakt einlesen.'],
      ['SEPA', 'Lastschrift-Mandate und Überweisungsdateien – auch ohne Stripe.'],
      ['DATEV', 'Buchungsstapel und Belege für deine Steuerberatung.'],
      ['Server in der EU', 'Selbst gehostet auf deinem Server, die Cloud läuft in Frankfurt am Main.'],
      ['Zwölf Sprachen', 'Jede Person wählt ihre Sprache für die Oberfläche, von Deutsch und Englisch bis Japanisch und Arabisch – samt Touren, Handbuch und Workflow-Katalog.'],
    ],
  },
  move: {
    h2: 'Von HighLevel in einem Rutsch',
    lead: 'Der eingebaute HighLevel-Import holt deinen Sub-Account herüber.',
    steps: [
      ['Token anlegen', 'In HighLevel unter Einstellungen → Private Integrations einen Token erstellen.'],
      ['Import starten', 'In {b} unter Einstellungen → Import einfügen und den Sub-Account wählen.'],
      ['Fertig', 'Kontakte, eigene Felder, Tags, Pipelines, Deals, Kalender und Termine sind da. Nochmal laufen lassen legt nichts doppelt an.'],
    ],
    note: 'Funnels und Workflows überträgt der Import nicht – dafür gibt es Vorlagen. Aus 25 weiteren Tools (HubSpot, Mailchimp, ActiveCampaign, Pipedrive …) holt der Umzugs-Assistent die Daten.',
  },
  vsHl: {
    h2: '{b} und HighLevel im Vergleich',
    lead: 'Listenpreise im Monat, nüchtern nebeneinander.',
    colFeature: 'Was du brauchst',
    colHl: 'HighLevel',
    colUs: '{b}',
    rows: [
      ['Einstieg', 'Starter: 97 $ (3 Sub-Accounts)', 'Selbst gehostet 0 € · Cloud Solo 49,99 €'],
      ['Unbegrenzt Sub-Accounts', 'Unlimited: 297 $', 'Selbst gehostet 0 € · Cloud Agentur 199 €'],
      ['SaaS-Modus (Weiterverkauf unter eigener Marke)', 'Agency Pro: 497 $', 'Selbst gehostet 0 € · in der Cloud nicht enthalten'],
      ['White-Label der Web-App', 'in den FAQ beschrieben, ohne Tarif-Angabe', 'Selbst gehostet 0 € · Cloud Agentur 199 €'],
      ['White-Label-Mobile-App', '497 $ Zusatz im Monat, oder im Enterprise-Tarif (Preis auf Anfrage)', 'teilweise – via PWA-Install mit deinem Namen und Icon (Android zusätzlich als APK), nicht in den App-Stores²'],
      ['Telefon- und E-Mail-Weiterverrechnung', 'Unlimited ohne Aufschlag, Agency Pro mit Aufschlag', 'selbst gehostet: eigene Anbieter-Schlüssel, direkt beim Anbieter bezahlt · Cloud: SMS zum Selbstkostenpreis oder eigene Schlüssel'],
      ['Quellcode', 'proprietär', 'offen (AGPL-3.0)'],
    ],
    foot: (date) => `Quelle: gohighlevel.com/pricing, abgerufen am ${date}.`,
    appNote: '² Keine App im App Store oder Play Store: die Web-App installiert man aus dem Browser, die APK lädt man vom Server. Die eigene Android-APK baust du mit der dokumentierten Anleitung.',
  },
  hlPage: {
    title: 'Open-Source-Alternative zu GoHighLevel: {b} – Preise, White-Label, Umzug',
    description: 'Die Open-Source-Alternative zu GoHighLevel. HighLevel kostet 97 $ bis 497 $ im Monat, die White-Label-App 497 $ extra. {b} ist Open Source: selbst gehostet 0 €, White-Label in der Cloud ab 199 €. Mit HighLevel-Import.',
    h1: 'Die Open-Source-Alternative zu GoHighLevel',
    lead: 'Was HighLevel kostet, was {b} kostet – und wie dein Sub-Account in einem Rutsch umzieht.',
    message: 'White-Label in der Cloud ab 199 €, SaaS-Modus selbst gehostet ab 0 €. Bei HighLevel beginnt der SaaS-Modus bei 497 $ im Monat, die White-Label-Mobile-App kostet weitere 497 $ im Monat.',
    messageNote: 'Unsere gebrandete App ist eine installierbare Web-App (PWA) plus eine selbst gebaute Android-APK, keine App im Store. Den SaaS-Modus (Weiterverkauf mit eigenen Tarifen und eigenem Stripe) gibt es selbst gehostet, in der Cloud noch nicht.',
    factsH2: 'HighLevel-Preise laut Preisseite',
    facts: ['Starter 97 $ im Monat: 3 Sub-Accounts.', 'Unlimited 297 $ im Monat: unbegrenzt Sub-Accounts, Telefon- und E-Mail-Weiterverrechnung ohne Aufschlag.', 'Agency Pro 497 $ im Monat: SaaS-Modus (Weiterverkauf unter eigener Marke), Weiterverrechnung mit Aufschlag.', 'White-Label-Mobile-App: 497 $ im Monat zusätzlich, oder im Enterprise-Tarif (Preis auf Anfrage).', 'White-Label der Desktop-Web-App: in den FAQ beschrieben, ohne Tarif-Angabe.'],
    importH2: 'Der HighLevel-Import',
    cta: 'Live-Demo öffnen',
  },
  disclaimer: (date) => `{b} ist ein unabhängiges Open-Source-Projekt und nicht mit HighLevel Inc. oder den anderen genannten Anbietern verbunden. Alle Marken gehören ihren Inhabern. Preise laut Anbieter-Webseiten, Stand ${date}.`,
  matrix: {
    h2: 'Vergleich mit anderen Tools',
    lead: 'Funktionen und Einstiegspreise, mit Quelle je Angabe.',
    all: 'Alle',
    asOf: (d) => `Stand ${d}`,
    sources: 'Quellen',
    yes: 'ja',
    partial: 'teilweise',
    no: 'nein',
    addon: 'gegen Aufpreis',
    unlisted: 'nicht ausgewiesen',
    from: 'ab',
    empty: 'Die Vergleichstabelle wird gerade aktualisiert.',
    vendorCol: 'Funktion',
    pageTitle: 'Vergleich: {b} und andere CRM- und Marketing-Tools',
    pageLead: 'Funktionen und Listenpreise von HighLevel, HubSpot, ActiveCampaign, ClickFunnels, systeme.io, Kajabi, Keap und weiteren – mit Quelle und Datum je Angabe.',
    priceRow: 'Einstiegspreis',
    ourPrice: '0 € / ab 49,99 €',
    priceNote: 'Preise in der Währung des Anbieters, monatlich; „nicht ausgewiesen“ heißt: auf den Seiten des Anbieters nicht genannt',
    notes: 'Anmerkungen',
    more: 'Ganze Vergleichstabelle',
    hlMore: 'Alles zu HighLevel',
    whyH2: 'Warum wechseln?',
    whyLead: 'Je Anbieter: was {b} zusätzlich bietet – und wo der andere heute besser ist.',
  },
  choose: {
    h2: 'Cloud oder selbst hosten?',
    lead: 'Dieselbe Software, alle Funktionen. Der Unterschied ist, wer den Server betreibt.',
    cloud: {
      title: 'Cloud',
      price: 'Solo 49,99 € · Team & Company 99,99 € · Agentur 199 €',
      items: [
        'In wenigen Minuten startklar – ohne Server, Docker oder Linux-Kenntnisse.',
        'Updates und Sicherheits-Patches spielen wir ein.',
        'Tägliche Server-Backups; deinen Datenexport (ZIP) machst du jederzeit selbst.',
        'TLS-Zertifikate und Betrieb übernehmen wir; eigene Domains im Tarif Agentur.',
        'Gehostet in Deutschland (Frankfurt am Main). AVV schließt du bei der Anmeldung ab und lädst ihn als PDF.',
        'KI-Kontingent, Push-Mitteilungen und die Apps funktionieren ohne Einrichtung.',
        'Keine Grenzen für Kontakte, Funnels und Workflows (Fair Use für E-Mails, KI und Speicher).',
        'Tarif Agentur: White-Label und Kunden-Sub-Accounts.',
      ],
      verdict: 'Für alle, die arbeiten wollen statt Server zu pflegen.',
    },
    self: {
      title: 'Selbst hosten',
      price: '0 € · AGPL-3.0',
      items: [
        'Volle Kontrolle: dein Server, deine Daten, deine Regeln.',
        'Kostenlos, ohne Grenzen, mit dem ganzen Quellcode – anpassbar bis ins Letzte.',
        'Inklusive SaaS-Modus: Sub-Accounts mit eigenen Tarifen über dein Stripe verkaufen.',
        'Updates, Backups, Sicherheit, TLS und E-Mail-Zustellbarkeit liegen bei dir – mit Anleitungen für Docker-Installation, Backups und Updates.',
        'Hilfe aus der Community über GitHub Issues und Discussions.',
      ],
      verdict: 'Für alle, die ihren Server selbst betreiben wollen – oder müssen.',
    },
    switch: 'Wechseln: Aus der Cloud exportierst du jederzeit alles als ZIP (JSON, CSV und Dateien); Kontakte liest der CSV-Import wieder ein. Einen kompletten Umzug zwischen Cloud und eigenem Server auf Knopfdruck gibt es noch nicht.',
  },
  stack: {
    h2: 'Ersetzt deinen Tool-Stack',
    lead: 'Was du sonst einzeln bezahlst – und was davon {b} mitbringt.',
    colFeature: 'Funktion',
    colReplaces: 'Ersetzt',
    colPrice: 'Andere Tools (Monat)',
    included: 'Inklusive',
    partial: 'Teilweise',
    unique: 'Selbst hostbar nur bei {b}',
    from: 'ab',
    total: 'Tool-Stack',
    totalUs: '0 €',
    totalUsNote: '(selbst gehostet)',
    totalCloud: 'Cloud ab 49,99 €/Monat',
    perMonth: '/ Monat',
    noPrice: 'kein öffentlicher Preis belegt',
    onRequest: 'Preis auf Anfrage',
    about: 'ab ca.',
    cheapest: 'günstigstes Tool je Zeile, 1 Nutzer, netto',
    fullOnly: (rows, eur) => `Nur die ${rows} vollständig abgedeckten Zeilen: ca. ${eur} im Monat.`,
    notCounted: 'Mit * markierte Zeilen zählen nicht zur Summe.',
    usage: 'Bei {b} kommen Nutzungskosten beim eigenen Anbieter hinzu (SMS, E-Mail-Versand, KI, Telefonminuten); manche Tools enthalten dafür ein Kontingent. Tools mit „Preis auf Anfrage“ zählen nicht.',
    foot: (date, priced, rows) => `Einstiegspreise laut Anbieter-Webseiten ohne MwSt., Stand ${date}; je Zeile das günstigste Tool für einen Nutzer. Die Summe umfasst ${priced} von ${rows} Zeilen. Quellen:`,
    noConversion: 'USD-Preise ohne Umrechnung.',
    converted: (rate, source) => `Dollar-Preise für die Summe umgerechnet${rate ? ` (1 € = ${rate.replace('.', ',')} $)` : ''}, Kursquelle: ${source}; in der Tabelle stehen die Preise in der Währung des Anbieters.`,
  },
  pricing: {
    h2: 'Preise',
    lead: 'Keine Gebühr pro Nutzer, kein Kontakt-Limit. Alle Funktionen in jedem Tarif – White-Label und Kunden-Accounts nur im Tarif Agentur.',
    self: { name: 'Selbst gehostet', price: '0 €', tag: 'Open Source unter AGPL-3.0', items: ['Alle Funktionen inklusive White-Label und SaaS-Modus', 'Unbegrenzt Nutzer, Kontakte, Sub-Accounts', 'Dein Server, deine Daten'], cta: 'Installieren' },
    solo: { name: 'Cloud Solo', tag: 'Für dich allein', items: ['1 Nutzer', 'Unbegrenzt Kontakte, Funnels, Workflows', 'Alle Funktionen außer White-Label und Kunden-Accounts'] },
    team: { name: 'Cloud Team & Company', tag: 'Für Teams und Firmen', items: ['Unbegrenzt Nutzer – keine Gebühr pro Platz', 'Unbegrenzt Kontakte, Funnels, Workflows', 'Alle Funktionen außer White-Label und Kunden-Accounts'] },
    agency: { name: 'Cloud Agentur', tag: 'White-Label für Agenturen', badge: 'White-Label', items: ['Deine Marke statt unserer: Name, Logo, Farben', 'Eigene Login-Domain und Domains für Kunden', 'App mit deinem Namen und Icon', 'Unbegrenzt Nutzer und Kunden-Sub-Accounts'] },
    perMonth: '/ Monat',
    yearly: (eur) => `oder ${eur} im Jahr`,
    vat: 'Preise netto zzgl. gesetzlicher USt.; die Steuer berechnet Stripe Tax beim Bezahlen nach deinem Land (Reverse Charge für Unternehmen in der EU mit USt-IdNr.).',
    allFeatures: 'Alle Funktionen in jedem Tarif – White-Label und Kunden-Accounts nur im Tarif Agentur.',
    ctaCloud: 'Cloud starten',
  },
  wl: {
    h2: 'White-Label im Tarif Agentur',
    lead: 'Für 199 € im Monat sehen deine Kunden deine Marke, nicht unsere.',
    items: [
      ['Name, Logo, Farben', 'Im Login, in der App und im Browser-Tab – für dich und für jeden Kunden einzeln.'],
      ['Login-Domain', 'crm.deine-agentur.de statt unserer Adresse; das Zertifikat kommt von selbst.'],
      ['Domains für Kunden', 'Jeder Kunden-Account bekommt auf Wunsch seine eigene Domain.'],
      ['Gebrandete App', 'Die installierbare Web-App trägt deinen Namen und dein Icon. Eine eigene Android-APK baust du mit der dokumentierten Anleitung.'],
      ['Kunden-Sub-Accounts', 'Getrennte Konten mit eigenen Logins, ohne Aufpreis pro Kunde.'],
    ],
    saas: 'Weiterverkaufen mit eigenen Tarifen und eigenem Stripe (SaaS-Modus) gehört zum selbst gehosteten Betrieb – in der Cloud ist er nicht enthalten.',
    appsLink: 'Zu den Apps',
  },
  apps: {
    h2: 'Apps für Android, iPhone, iPad und XR',
    lead: 'Ohne App Store: die Android-App kommt direkt von unserem Server, iPhone, iPad und XR-Brillen nutzen die Web-App.',
    android: {
      title: 'Android',
      sub: (v, mb) => `APK · v${v} · ${mb} MB`,
      subNone: 'APK · bald verfügbar',
      button: 'Android-App laden',
      sha: 'SHA-256',
      qr: 'QR-Code zur Download-Seite',
      steps: [
        'Auf dem Handy die APK laden (oder den QR-Code scannen).',
        'Datei öffnen. Fragt Android nach, für den Browser „Apps aus dieser Quelle zulassen“ einschalten.',
        '„Installieren“ tippen. Warnt Play Protect, über „Weitere Details“ → „Trotzdem installieren“ bestätigen.',
        'Updates meldet die App selbst und prüft die Prüfsumme.',
      ],
      firstStart: 'Diese APK verbindet sich mit unserer Cloud. Für deinen eigenen Server baust du die App mit deiner Adresse oder lädst sie von deiner Instanz unter /android.',
      none: 'Die APK ist noch nicht hochgeladen.',
    },
    ios: {
      title: 'iPhone & iPad · Web-App',
      sub: 'Zum Home-Bildschirm hinzufügen',
      button: 'Web-App öffnen',
      qr: 'QR-Code zur Web-App',
      steps: ['Die Web-App in Safari öffnen (QR-Code scannen).', 'Unten auf „Teilen“ tippen.', '„Zum Home-Bildschirm“ wählen und „Hinzufügen“ tippen.', 'Vom Home-Bildschirm starten und anmelden.'],
      works: 'Was funktioniert',
      worksItems: ['Push-Mitteilungen ab iOS 16.4', 'Zähler am App-Symbol', 'Startet offline mit der App-Hülle', 'Vollbild ohne Browser-Leiste'],
      note: 'Eine Web-App für iPhone und iPad, keine App aus dem App Store – eine native iOS-App gibt es noch nicht.',
    },
    xr: {
      title: 'XR- und Datenbrillen (Beta)',
      sub: 'Im Browser der Brille – ohne App Store',
      text: 'Raum-Modus, Arbeitsfläche mit 2–4 Seiten nebeneinander und Boards als schwebende Panels in WebXR.',
      more: 'Mehr zu XR',
      docs: 'So funktioniert XR',
    },
    agency: 'Agenturen bekommen beide Apps unter ihrer Marke: die Web-App automatisch mit Name und Icon, die Android-APK baust du mit dem dokumentierten Skript selbst.',
  },
  install: {
    h2: 'Mit einem Befehl installiert',
    lead: 'Auf jedem Linux-Server mit Docker und einer Domain – mit automatischem HTTPS.',
    copy: 'Kopieren',
    copied: 'Kopiert',
    github: 'Quellcode auf GitHub',
    docs: 'Anleitung',
    note: 'Das Skript zeigt vor jedem Schritt, was es tut. Lieber von Hand: git clone, .env anpassen, docker compose up.',
  },
  faq: {
    h2: 'Häufige Fragen',
    items: [
      ['Ist {b} wirklich kostenlos?', 'Selbst gehostet ja: Open Source unter AGPL-3.0, alle Funktionen, keine Nutzer- oder Kontaktgrenzen. Du zahlst nur deinen Server. Die Cloud kostet ab 49,99 € im Monat zzgl. USt.'],
      ['Wie unterscheidet sich {b} von HighLevel?', '{b} deckt die Kernbereiche ab – CRM, Postfach, Funnels, Automationen, Kalender, Kurse, Rechnungen – und ist Open Source. Nicht alles ist gleich: eine App im Store gibt es bei uns nicht, und manche Integrationen fehlen. Die Vergleichstabelle zeigt beides.'],
      ['Kann ich von HighLevel umziehen?', 'Ja. Der HighLevel-Import holt Kontakte, eigene Felder, Tags, Pipelines, Deals, Kalender und Termine. Funnels und Workflows baust du mit Vorlagen nach.'],
      ['Wo liegen meine Daten?', 'Selbst gehostet auf deinem Server. In der Cloud in Frankfurt am Main, Deutschland – mit Auftragsverarbeitungsvertrag.'],
      ['Gibt es eine Gebühr pro Nutzer?', 'Nein. Cloud Team & Company und Cloud Agentur haben unbegrenzt Nutzer zum gleichen Preis.'],
      ['Was bedeutet AGPL für meine Agentur?', 'Du darfst {b} frei nutzen, anpassen und für Kunden betreiben. Wer eine veränderte Fassung als Dienst anbietet, muss den geänderten Quellcode den Nutzern zugänglich machen.'],
      ['Gibt es eine Demo?', 'Ja, mit erfundenen Daten. Sie wird jede Nacht zurückgesetzt und verschickt nichts nach außen.'],
      ['Was ist der KI-Assistent?', 'Der eingebaute Agent als Sprach-Begleiter im Fokus-Modus – Name, Avatar und Ton wählst du selbst: Du fragst per Stimme oder Text und bekommst Antworten mit Live-Zahlen, morgens auf Wunsch ein Wachstums-Briefing, Check-ins und Meldungen, wenn etwas passiert. Er bereitet Entwürfe und nächste Schritte vor; was verschickt, geändert oder bezahlt wird, wartet auf deinen Klick.'],
      ['Wer pflegt die Daten – ich oder die Agenten?', 'Beide, in derselben Datenbank. Verbinde Claude, ChatGPT, Codex, Hermes oder eigene Agenten über MCP oder die REST-API und lass sie Kontakte, Deals, Notizen, Aufgaben, Rechnungen und Projekte anlegen und aktualisieren – mit den Rechten ihres Schlüssels oder Logins, jede Änderung im Protokoll und rückgängig zu machen.'],
      ['Brauche ich KI, um {b} zu nutzen?', 'Nein. Alle Funktionen laufen ohne KI-Anbieter; „Was brennt?“, die Briefings und die Check-ins werden aus deinen Zahlen berechnet, die KI formuliert sie nur. Für KI bringst du deinen eigenen Schlüssel mit – oder für deine persönlichen Chats dein eigenes Abo.'],
      ['Kann ich mein ChatGPT- oder Claude-Abo nutzen?', 'Für deine eigenen Chats ja – auf den offiziellen Wegen: Claude über die unveränderte Claude-Code-CLI auf deinem eigenen Rechner (die Bridge), ChatGPT mit OpenAIs „Mit ChatGPT anmelden“ bei selbst gehosteten Installationen (bei gehosteten Diensten aus, bis OpenAI zustimmt). Automationen, geplante Agenten und andere Personen nutzen immer API-Schlüssel.'],
    ],
  },
  foot: { imprint: 'Impressum', privacy: 'Datenschutz', source: 'Quellcode (AGPL-3.0)', robot: 'The Android robot is reproduced or modified from work created and shared by Google and used according to terms described in the Creative Commons 3.0 Attribution License.', madeIn: 'Open Source aus Deutschland', noTracking: 'Diese Seite setzt keine Cookies und lädt nichts von Dritten.' },
};

const en: Copy = {
  lang: 'en',
  locale: 'en-GB',
  title: '{b} – the free, open-source growth OS: CRM, funnels, automations and AI agents',
  description: 'The free, open-source growth OS for agentic solopreneurs, agencies, small businesses and startups: CRM, funnels, inbox, automations and an AI business developer. Self-host it free (AGPL) or use the cloud from €49.99 a month. No per-seat fees.',
  nav: { agents: 'Agents', why: 'Why {b}', features: 'Features', academy: 'Academy', calc: 'Calculator', compare: 'Compare', pricing: 'Pricing', faq: 'FAQ', menu: 'Main menu', language: 'Language', skip: 'Skip to content', login: 'Sign in' },
  hero: {
    eyebrow: 'Open source · Self-host free · Cloud from €49.99',
    h1: 'Your platform for',
    rotate: ['AI agents', 'sales & CRM', 'funnels & websites', 'email marketing', 'online courses', 'bookings', 'invoicing'],
    h1Tail: 'for agentic solopreneurs, agencies, small businesses & startups',
    sub: 'Every morning your AI agents go through your numbers, spot the deal you forgot and draft the follow-up. You approve it with one click.',
    subStrong: 'One source of truth, and you own it.',
    badges: ['Open source (AGPL)', 'Plug in your own agent or AIOS via MCP & REST', 'Your Claude or ChatGPT plan for your own chats', 'Hosted in Frankfurt', 'GDPR'],
    ctaDemo: 'Try the live demo',
    ctaSelf: 'Self-host with 1 command',
    ctaCloud: 'Start in the cloud',
    star: 'on GitHub',
    starCount: (n) => `${n} ${n === '1' ? 'star' : 'stars'} · public since Nov 1, 2026`,
    mockLabel: 'Real screenshots from the demo',
  },
  ai: {
    h2: 'Built for AI agents',
    lead: 'The built-in agent, your own agents and any MCP client use the same tools as your team, with the same permissions and the same audit log.',
    items: [
      ['HyperLevel Agent on every page', 'Press Ctrl/⌘+J and it finds, summarises, creates and updates, all within your permissions. Every step shows up as a card you can undo, and it asks before it sends, deletes or pays.'],
      ['Your own AI co-workers', 'Give each one a role, instructions, tools, knowledge, a schedule and inbox auto-replies. Or just describe the agent and let AI draft it for you.'],
      ['MCP server built in', 'One endpoint, /mcp, with OAuth 2.1 (PKCE) or API keys. Works with Claude, ChatGPT, Codex, Cursor, Hermes and any other MCP client.'],
      ['AI steps in every workflow', 'Classify, extract, summarise, translate, detect sentiment, run an agent, generate images, video and speech.'],
      ['A voice agent on the phone', 'Takes and makes calls (via Twilio), qualifies leads and books appointments, using the voice provider of your choice.'],
      ['Drafts, not surprises', 'Draft replies for email, SMS and WhatsApp wait in your inbox. You check them and send with one click.'],
      ['Any model, with a fallback chain', 'Bring your own key for any model (BYOK). If a model fails, the agent retries, then moves on to the next one.'],
      ['Your ChatGPT or Claude plan', 'For your own chats: Claude Code on your computer through the bridge, or “Sign in with ChatGPT” on self-hosted installs. Automations use API keys.'],
    ],
    tools: (n) => `${n} MCP tools`,
    toolsNote: 'Counted live. Every tool goes through the regular REST API, so permissions, validation and the audit log always apply.',
    snippetLabel: 'Connect Codex or Claude Code',
    snippetNote: 'From the docs (docs/ai-tools.md). No key? Both sign in via OAuth.',
    docs: 'Guide for every AI tool',
  },
  proof: { title: 'Counted, not claimed', tools: 'MCP tools', triggers: 'workflow triggers', actions: 'workflow actions', integrations: 'integrations', tests: 'automated tests', note: 'Counted in the running code; tests are counted in the repository at build time.' },
  calc: {
    h2: 'How much could you save?',
    lead: 'Your result is saved in the link, so you can share it.',
    modes: 'Compare with',
    modeMix: 'Typical tool mix',
    modeHl: 'Coming from HighLevel',
    mixLead: 'Which tools are you paying for today?',
    mixTools: 'Your tools',
    mixPerSeat: 'Monthly prices for one user; some tools charge for every additional user.',
    resultMix: (eur, n) => `Your ${n} tools: about ${eur} a month`,
    mixFoot: (date, rate) => `Entry prices per the vendors' websites, as of ${date}; dollar prices converted at the ECB reference rate (€1 = $${rate}).`,
    plan: 'Your HighLevel plan',
    plans: { starter: 'Starter · $97 (3 sub-accounts)', unlimited: 'Unlimited · $297 (unlimited sub-accounts)', pro: 'Agency Pro · $497 (SaaS mode)' },
    subs: 'Sub-accounts',
    wlApp: 'White-label mobile app',
    wlAppHint: '$497 a month extra at HighLevel',
    hosting: 'How you use {b}',
    self: 'Self-hosted',
    cloud: 'Cloud',
    submit: 'Calculate',
    resultHl: (usd, plan) => `HighLevel ${plan}: ${usd} a month`,
    resultUs: (what) => `{b}: ${what}`,
    save: (eur) => `You save ${eur} a year.`,
    bumped: 'Starter only includes 3 sub-accounts, so this uses Unlimited.',
    saasSelf: 'SaaS mode (reselling with your own plans) comes with self-hosting, not with the cloud, so it is calculated at $0.',
    ourPlan: { self: 'self-hosted $0', solo: 'Cloud Solo', team: 'Cloud Team & Company', agency: 'Cloud Agency' },
    perMonth: 'a month',
    perYear: 'a year',
    share: 'Share the result',
    shareText: (eur) => `I save ${eur} a year with {b} instead of HighLevel. It’s open source and free to self-host.`,
    foot: (date, rate) => `HighLevel list prices of ${date} (gohighlevel.com/pricing), monthly; converted at the ECB reference rate of ${date} (€1 = $${rate}). If you self-host, you only pay for your server (usually €5–15 a month), not for a licence.`,
  },
  features: {
    h2: 'Everything you’d otherwise need five subscriptions for',
    lead: 'One Node app, one SQLite file, unlimited sub-accounts.',
    items: (n) => [
      ['CRM & smart lists', 'Contacts, companies, deals, custom objects, lead scoring and saved lists with your own columns, private or shared.'],
      ['Unified inbox', 'Email, SMS, WhatsApp, Messenger, Instagram, live chat and calls in one list, with team assignment and AI drafts.'],
      ['Funnels & websites', 'A builder with templates, a blog, A/B tests, SEO and accessibility checks. Or describe the page and let AI draft it.'],
      ['Automations', `${n.triggers} triggers and ${n.actions} actions, AI steps, a visual editor, test runs and versions. Or describe what you need and review the AI’s draft.`],
      ['Forms & surveys', 'One question at a time, logic jumps, scoring and payments, with fields that write straight to the contact, company, deal or your own objects.'],
      ['Calendars & booking', 'Booking pages, team calendars with round robin, payment at booking, recurring appointments, service menus and multiple reminders.'],
      ['Rentals & event tickets', 'Rent out items by the day or night without double bookings. Sell event tickets with up to 20 ticket types, QR codes and check-in.'],
      ['Courses & community', 'A members’ area with your own videos, quizzes and certificates, a community with paid tiers, and webinars.'],
      ['Client portal', 'Clients see their appointments and the files you share, and can upload documents themselves if you let them.'],
      ['Invoices & light bookkeeping', 'Quotes, invoices with gapless numbering, XRechnung and ZUGFeRD, payment reminders, SEPA and DATEV export.'],
      ['Helpdesk', 'Tickets with SLAs, knowledge base and help center, CSAT and NPS.'],
      ['Projects & time', 'Lists, boards, Gantt, time tracking and timesheets that turn into invoice drafts.'],
      ['Living Boards & Canvas', 'Dashboards you build just by asking, and infinite whiteboards with live CRM cards where agents draw alongside you.'],
      ['Agency & white-label', 'Unlimited sub-accounts, client logins, your brand and domains, snapshots, and SaaS mode for reselling.'],
      ['Telephony & voice', 'Browser phone, call menus and queues, power dialer, call intelligence and an AI phone agent.'],
      ['Apps & sign-in', 'Android app with 13 widgets, and a web app for iPhone and iPad. Sign in with Google, Microsoft, GitHub, Apple or a passkey.'],
    ],
    more: 'Every feature in the README',
  },
  dach: {
    h2: 'Your CRM belongs to you.',
    lead: 'Built for businesses in Germany, Austria and Switzerland.',
    items: [
      ['GDPR', 'Consent records, double opt-in, data access and erasure in one click, and a DPA template.'],
      ['Built with GoBD in mind', 'Gapless invoice numbers, locked invoices, an audit log and a receipt archive, as German bookkeeping rules expect.'],
      ['XRechnung & ZUGFeRD', 'Create German e-invoices and read incoming ones accurately.'],
      ['SEPA', 'Direct debit mandates and transfer files, even without Stripe.'],
      ['DATEV', 'Booking batches and receipts for your tax advisor.'],
      ['Servers in the EU', 'Self-hosted on your own server, or in our cloud in Frankfurt am Main.'],
      ['Twelve languages', 'Everyone picks their own interface language, from German and English to Japanese and Arabic. Tours, handbook and workflow catalogue included.'],
    ],
  },
  move: {
    h2: 'Move from HighLevel in one go',
    lead: 'The built-in HighLevel import brings your sub-account across.',
    steps: [
      ['Create a token', 'In HighLevel, Settings → Private Integrations → create a token.'],
      ['Start the import', 'In {b}, paste it under Settings → Import and choose the sub-account.'],
      ['Done', 'Your contacts, custom fields, tags, pipelines, deals, calendars and appointments are there. Run it again any time without creating duplicates.'],
    ],
    note: 'Funnels and workflows are not imported, but templates help you rebuild them. The switching wizard brings data from 25 more tools (HubSpot, Mailchimp, ActiveCampaign, Pipedrive …).',
  },
  vsHl: {
    h2: '{b} and HighLevel side by side',
    lead: 'Monthly list prices, side by side.',
    colFeature: 'What you need',
    colHl: 'HighLevel',
    colUs: '{b}',
    rows: [
      ['Entry', 'Starter: $97 (3 sub-accounts)', 'Self-hosted $0 · Cloud Solo €49.99'],
      ['Unlimited sub-accounts', 'Unlimited: $297', 'Self-hosted $0 · Cloud Agency €199'],
      ['SaaS mode (reselling under your own brand)', 'Agency Pro: $497', 'Self-hosted $0 · not part of the cloud'],
      ['White-label web app', 'described in the FAQ, no plan named', 'Self-hosted $0 · Cloud Agency €199'],
      ['White-label mobile app', '$497 a month add-on, or in Enterprise (price on request)', 'partly – via PWA install with your name and icon (Android also as an APK), not in the app stores²'],
      ['Phone and email rebilling', 'Unlimited without markup, Agency Pro with markup', 'self-hosted: your own provider keys, paid to the provider directly · cloud: SMS at cost, or your own keys'],
      ['Source code', 'proprietary', 'open (AGPL-3.0)'],
    ],
    foot: (date) => `Source: gohighlevel.com/pricing, retrieved ${date}.`,
    appNote: '² Not in the App Store or Play Store: the web app installs from the browser, the APK downloads from the server. You build your own Android APK with the documented guide.',
  },
  hlPage: {
    title: 'Open-source GoHighLevel alternative: {b} – prices, white-label, switching',
    description: 'The open-source GoHighLevel alternative. HighLevel costs $97 to $497 a month, the white-label app $497 extra. {b} is open source: $0 self-hosted, white-label in the cloud from €199. HighLevel import included.',
    h1: 'The open-source GoHighLevel alternative',
    lead: 'What HighLevel costs, what {b} costs, and how to move your sub-account in one go.',
    message: 'White-label in the cloud from €199, SaaS mode self-hosted from $0. At HighLevel, SaaS mode starts at $497 a month, and the white-label mobile app costs another $497 a month.',
    messageNote: 'Our branded app is an installable web app (PWA) plus a self-built Android APK, not an app-store app. SaaS mode (reselling with your own plans and your own Stripe) is part of self-hosting, not of the cloud yet.',
    factsH2: "HighLevel's prices per its pricing page",
    facts: ['Starter $97 a month: 3 sub-accounts.', 'Unlimited $297 a month: unlimited sub-accounts, phone and email rebilling without markup.', 'Agency Pro $497 a month: SaaS mode (reselling under your own brand), rebilling with markup.', 'White-label mobile app: $497 a month on top, or in Enterprise (price on request).', 'White-label of the desktop web app: described in the FAQ without naming a plan.'],
    importH2: 'The HighLevel import',
    cta: 'Open the live demo',
  },
  disclaimer: (date) => `{b} is an independent open-source project and is not affiliated with HighLevel Inc. or the other vendors named. All trademarks belong to their owners. Prices per the vendors' websites, as of ${date}.`,
  matrix: {
    h2: 'Compared with other tools',
    lead: 'Features and entry prices, with a source for every claim.',
    all: 'All',
    asOf: (d) => `As of ${d}`,
    sources: 'Sources',
    yes: 'yes',
    partial: 'partly',
    no: 'no',
    addon: 'paid add-on',
    unlisted: 'not stated',
    from: 'from',
    empty: 'The comparison table is being updated.',
    vendorCol: 'Feature',
    pageTitle: 'Comparison: {b} and other CRM and marketing tools',
    pageLead: 'Features and list prices of HighLevel, HubSpot, ActiveCampaign, ClickFunnels, systeme.io, Kajabi, Keap and more, with a source and date for every cell.',
    priceRow: 'Entry price',
    ourPrice: '$0 / from €49.99',
    priceNote: "Prices in the vendor's currency, monthly; “not stated” means the vendor's pages do not mention it; the research notes are in German",
    notes: 'Notes',
    more: 'Full comparison table',
    hlMore: 'All about HighLevel',
    whyH2: 'Why switch?',
    whyLead: 'Vendor by vendor: what {b} adds, and where the other tool is still better today.',
  },
  choose: {
    h2: 'Cloud or self-hosted?',
    lead: 'Same software, every feature. The only question is who runs the server.',
    cloud: {
      title: 'Cloud',
      price: 'Solo €49.99 · Team & Company €99.99 · Agency €199',
      items: [
        'Up and running in minutes. No server, Docker or Linux skills needed.',
        'We install updates and security patches.',
        'Daily server backups, plus a self-service export of your data (ZIP) any time.',
        'We take care of TLS certificates and operations. Custom domains on the Agency plan.',
        'Hosted in Germany (Frankfurt am Main). Sign the DPA at sign-up and download it as a PDF.',
        'An AI allowance, push notifications and the apps work out of the box.',
        'No limits on contacts, funnels or workflows (fair use for emails, AI and storage).',
        'Agency plan: white-label and client sub-accounts.',
      ],
      verdict: 'For people who want to get work done, not maintain servers.',
    },
    self: {
      title: 'Self-hosted',
      price: '$0 · AGPL-3.0',
      items: [
        'Full control: your server, your data, your rules.',
        'Free, no limits, full source code. Customise anything.',
        'SaaS mode included: sell sub-accounts on your own plans through your own Stripe account.',
        'You look after updates, backups, security, TLS and email deliverability. Guides cover the Docker install, backups and updates.',
        'Community help through GitHub Issues and Discussions.',
      ],
      verdict: 'For people who want to run their own server, or have to.',
    },
    switch: 'Switching: export everything from the cloud as a ZIP (JSON, CSV and files) at any time; the CSV import reads contacts back in. A one-click move between the cloud and your own server does not exist yet.',
  },
  stack: {
    h2: 'Replaces your stack',
    lead: 'What you’d otherwise pay for one by one, and what {b} already includes.',
    colFeature: 'Feature',
    colReplaces: 'Replaces',
    colPrice: 'Other tools (month)',
    included: 'Included',
    partial: 'Partly',
    unique: 'Self-hostable only with {b}',
    from: 'from',
    total: 'Tool stack',
    totalUs: '€0',
    totalUsNote: '(self-hosted)',
    totalCloud: 'Cloud from €49.99/month',
    perMonth: '/ month',
    noPrice: 'no public price on record',
    onRequest: 'price on request',
    about: 'from about',
    cheapest: 'cheapest tool per row, 1 user, net',
    fullOnly: (rows, eur) => `The ${rows} fully covered rows alone: about ${eur} a month.`,
    notCounted: 'Rows marked * are not in the total.',
    usage: 'With {b}, you also pay your own providers for usage (SMS, email sending, AI, call minutes); some of the other tools include an allowance for this. Tools with “price on request” are not counted.',
    foot: (date, priced, rows) => `Entry prices per the vendors' websites, without VAT, as of ${date}; the cheapest tool per row for one user. The total covers ${priced} of ${rows} rows. Sources:`,
    noConversion: 'USD prices are not converted.',
    converted: (rate, source) => `Dollar prices converted for the total${rate ? ` (€1 = $${rate})` : ''}, rate source: ${source}; the table shows each vendor's own currency.`,
  },
  pricing: {
    h2: 'Pricing',
    lead: 'No per-seat fees, no contact limits. Every plan has every feature; only white-label and client accounts are reserved for the Agency plan.',
    self: { name: 'Self-hosted', price: '€0', tag: 'Open source under AGPL-3.0', items: ['Every feature, white-label and SaaS mode included', 'Unlimited users, contacts, sub-accounts', 'Your server, your data'], cta: 'Install' },
    solo: { name: 'Cloud Solo', tag: 'Just you', items: ['1 user', 'Unlimited contacts, funnels, workflows', 'Every feature except white-label and client accounts'] },
    team: { name: 'Cloud Team & Company', tag: 'For teams and companies', items: ['Unlimited users, no per-seat fee', 'Unlimited contacts, funnels, workflows', 'Every feature except white-label and client accounts'] },
    agency: { name: 'Cloud Agency', tag: 'White-label for agencies', badge: 'White-label', items: ['Your brand instead of ours: name, logo, colours', 'Your own login domain and domains for clients', 'App with your name and icon', 'Unlimited users and client sub-accounts'] },
    perMonth: '/ month',
    yearly: (eur) => `or ${eur} a year`,
    vat: 'Prices exclude VAT. Stripe Tax calculates the tax for your country at checkout (reverse charge for EU businesses with a VAT ID).',
    allFeatures: 'Every plan has every feature; only white-label and client accounts are reserved for the Agency plan.',
    ctaCloud: 'Start in the cloud',
  },
  wl: {
    h2: 'White-label on the Agency plan',
    lead: 'For €199 a month your clients see your brand, not ours.',
    items: [
      ['Name, logo, colours', 'On the login page, in the app and in the browser tab, for you and for each client.'],
      ['Login domain', 'crm.your-agency.com instead of our address. The certificate is set up automatically.'],
      ['Domains for clients', 'Every client account can have its own domain.'],
      ['Branded app', 'The installable web app carries your name and icon. Build your own Android APK with the documented guide.'],
      ['Client sub-accounts', 'Separate accounts with their own logins and no fee per client.'],
    ],
    saas: 'Reselling with your own plans and your own Stripe (SaaS mode) comes with self-hosting and is not included in the cloud.',
    appsLink: 'See the apps',
  },
  apps: {
    h2: 'Apps for Android, iPhone, iPad and XR',
    lead: 'No app store needed: the Android app comes straight from our server, while iPhone, iPad and XR headsets use the web app.',
    android: {
      title: 'Android',
      sub: (v, mb) => `APK · v${v} · ${mb} MB`,
      subNone: 'APK · coming soon',
      button: 'Get the Android app',
      sha: 'SHA-256',
      qr: 'QR code to the download page',
      steps: [
        'Download the APK on your phone (or scan the QR code).',
        'Open the file. If Android asks, allow “Install unknown apps” for your browser.',
        'Tap “Install”. If Play Protect warns, confirm with “More details” → “Install anyway”.',
        'The app tells you about updates and verifies the checksum.',
      ],
      firstStart: 'This APK connects to our cloud. For your own server, build the app with your address or download it from your instance at /android.',
      none: 'The APK has not been uploaded yet.',
    },
    ios: {
      title: 'iPhone & iPad · Web app',
      sub: 'Add to Home Screen',
      button: 'Open the web app',
      qr: 'QR code to the web app',
      steps: ['Open the web app in Safari (scan the QR code).', 'Tap “Share” at the bottom.', 'Choose “Add to Home Screen”, then “Add”.', 'Start it from the home screen and sign in.'],
      works: 'What works',
      worksItems: ['Push notifications from iOS 16.4', 'Badge count on the icon', 'Opens even when you’re offline', 'Full screen without the browser bar'],
      note: 'A web app for iPhone and iPad, not an App Store app – there is no native iOS app yet.',
    },
    xr: {
      title: 'XR headsets and display glasses (beta)',
      sub: "In the headset's browser – no app store",
      text: 'Spatial mode, a workspace with 2–4 pages side by side and boards as floating panels in WebXR.',
      more: 'More about XR',
      docs: 'How XR works',
    },
    agency: 'Agencies get both apps under their own brand: the web app automatically with name and icon; the Android APK you build yourself with the documented script.',
  },
  install: {
    h2: 'Installed with one command',
    lead: 'On any Linux server with Docker and a domain – with automatic HTTPS.',
    copy: 'Copy',
    copied: 'Copied',
    github: 'Source on GitHub',
    docs: 'Guide',
    note: 'The script tells you what it is about to do before every step. Rather do it by hand? git clone, edit .env, docker compose up.',
  },
  faq: {
    h2: 'FAQ',
    items: [
      ['Is {b} really free?', 'If you self-host, yes: open source under AGPL-3.0, every feature, no user or contact limits. You only pay for your server. The cloud starts at €49.99 a month plus VAT.'],
      ['How is {b} different from HighLevel?', '{b} covers the core areas – CRM, inbox, funnels, automations, calendars, courses, invoices – and is open source. It is not a one-to-one copy: there is no app-store app, and some integrations are missing. The comparison table shows both sides.'],
      ['Can I move from HighLevel?', 'Yes. The HighLevel import brings contacts, custom fields, tags, pipelines, deals, calendars and appointments. You rebuild funnels and workflows with templates.'],
      ['Where is my data?', 'If you self-host, on your own server. With the cloud, in Frankfurt am Main, Germany, covered by a data processing agreement.'],
      ['Is there a per-seat fee?', 'No. Cloud Team & Company and Cloud Agency have unlimited users at the same price.'],
      ['What does the AGPL mean for my agency?', 'You are free to use {b}, adapt it and run it for clients. If you offer a modified version as a service, you have to make the modified source code available to its users.'],
      ['Is there a demo?', 'Yes, with made-up data. It resets every night and never sends anything.'],
      ['What is the AI assistant?', 'It is the built-in agent as a voice companion in focus mode. You choose its name, avatar and tone, ask by voice or text, and get answers with live numbers. If you like, it also gives you a growth briefing in the morning, checks in during the day and alerts you when something happens. It prepares drafts and next steps; anything that gets sent, changed or paid waits for your click.'],
      ['Who keeps the data up to date, me or the agents?', 'Both of you, in the same database. Connect Claude, ChatGPT, Codex, Hermes or your own agents over MCP or the REST API and let them create and update contacts, deals, notes, tasks, invoices and projects – within the permissions of the key or login they use. Every change is logged and can be undone.'],
      ['Do I need AI to use {b}?', 'No. Every feature works without an AI provider. Hotspots, briefings and check-ins are calculated from your numbers; AI only puts them into words. If you want AI, bring your own key or, for your personal chats, your own subscription.'],
      ['Can I use my ChatGPT or Claude subscription?', "For your own chats, yes, through the official routes: Claude through the unmodified Claude Code CLI on your own computer (the bridge), ChatGPT with OpenAI's “Sign in with ChatGPT” on self-hosted installs (off on hosted services until OpenAI approves). Automations, scheduled agents and other people always use API keys."],
    ],
  },
  foot: { imprint: 'Legal notice', privacy: 'Privacy', source: 'Source code (AGPL-3.0)', robot: 'The Android robot is reproduced or modified from work created and shared by Google and used according to terms described in the Creative Commons 3.0 Attribution License.', madeIn: 'Open source from Germany', noTracking: 'This page sets no cookies and loads nothing from third parties.' },
};

export const COPY: Record<Lang, Copy> = { de, en, ...fromPacks((p) => p.copy) };
