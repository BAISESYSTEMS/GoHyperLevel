import type { App } from '../core/app.js';

/** Only literal text is translated. Identifiers, merge fields, and numbers stay in the original data. */
export function translateDemoCopy<T>(value: T, catalog: Record<string, string>): T {
  if (typeof value === 'string') return (Object.hasOwn(catalog, value) ? catalog[value] : value) as T;
  if (Array.isArray(value)) return value.map((item) => translateDemoCopy(item, catalog)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translateDemoCopy(item, catalog)])) as T;
  }
  return value;
}

// The standard project templates create these tasks and sections through the project API.
const PROJECT_TEXT: Record<string, string> = {
  Allgemein: 'General', Konzept: 'Planning', Entwicklung: 'Development', Inhalte: 'Content',
  Vorbereitung: 'Preparation', Einrichtung: 'Setup', Übergabe: 'Handover',
  Offen: 'Open', 'In Arbeit': 'In progress', 'In Prüfung': 'In review', Erledigt: 'Done',
  'Freigabe Kunde': 'Customer approval', Fertig: 'Complete',
  'Anforderungen und Ziele klären': 'Clarify requirements and goals',
  'Zielgruppe und Wettbewerber': 'Identify target audience and competitors',
  'Funktionen und Seitenstruktur': 'Define features and site structure',
  'Sitemap und Wireframes': 'Sitemap and wireframes',
  'Konzept-Freigabe durch den Kunden': 'Get client approval for the plan',
  'Design der Startseite und Vorlagen': 'Design the homepage and templates',
  'Design-Freigabe durch den Kunden': 'Get client approval for the design',
  'Umsetzung der Seiten': 'Build the pages',
  'Grundgerüst und Navigation': 'Build the site structure and navigation',
  Seitenvorlagen: 'Page templates', 'Formulare und Tracking': 'Forms and tracking',
  'Mobile Ansicht prüfen': 'Review the mobile layout',
  'Texte und Bilder vom Kunden einsammeln': 'Collect copy and images from the client',
  'Inhalte einpflegen': 'Add the content', 'Test und Fehlerbehebung': 'Test and fix issues',
  'Abnahme durch den Kunden': 'Get final client approval', 'Nachbetreuung und Schlussrechnung': 'Follow up and send the final invoice',
  'Vertrag und Auftragsbestätigung ablegen': 'File the contract and order confirmation',
  'Briefing-Fragebogen an den Kunden senden': 'Send the project questionnaire to the client',
  'Zugangsdaten und Freigaben einsammeln': 'Collect access details and approvals',
  'Domain und Hosting': 'Domain and hosting', 'Social-Media-Konten': 'Social media accounts',
  'Werbekonten und Analytics': 'Ad accounts and analytics', 'Kick-off-Termin vereinbaren': 'Schedule the kickoff',
  'Kick-off durchführen': 'Hold the kickoff meeting', 'Protokoll und Zeitplan an den Kunden schicken': 'Send minutes and timeline to the client',
  'Konten und Tools einrichten': 'Set up accounts and tools', 'Projektordner und Kanäle anlegen': 'Create project folders and channels',
  'Tracking einrichten': 'Set up tracking', 'Vorlagen und Texte vorbereiten': 'Prepare templates and copy',
  'Alles testen und Fehler beheben': 'Test everything and fix issues', 'Schulung für den Kunden': 'Train the client',
  'Schlussrechnung stellen': 'Send the final invoice',
};

const REPORT_TEXT: Record<string, string> = {
  Vertrieb: 'Sales', Umsatz: 'Revenue', 'Neue Leads': 'New leads', 'Formular-Einsendungen': 'Form submissions',
  'Öffnungsrate Kampagnen': 'Campaign open rate', 'Leads je Quelle': 'Leads by source', 'Leads je Woche': 'Leads by week',
  'Kampagnen-Performance': 'Campaign performance', 'Formular-Conversion': 'Form conversion rate',
  'Bezahlter Umsatz': 'Collected revenue', 'Offene Rechnungen': 'Open invoices', 'Davon überfällig': 'Overdue invoices',
  'Umsatz je Monat': 'Monthly revenue', 'Umsatz je Produkt': 'Revenue by product', 'Offene Rechnungen je Kunde': 'Open invoices by customer',
  'MRR je Intervall': 'MRR by interval', 'Offener Pipeline-Wert': 'Open pipeline value', 'Umsatzprognose (gewichtet)': 'Weighted revenue forecast',
  'Win-Rate': 'Win rate', 'Deal-Geschwindigkeit': 'Deal velocity', 'Pipeline-Wert je Phase': 'Pipeline value by stage',
  'Umsatzprognose je Phase': 'Revenue forecast by stage', 'Gewonnener Umsatz je Monat': 'Won revenue by month',
  'Prognose je erwartetem Abschlussmonat': 'Forecast by expected close month', 'Verlorene Deals nach Grund': 'Lost deals by reason',
  'Deals je Zuständigem': 'Deals by owner',
};

export function localizeDemoProjects(app: App, locationId: string) {
  const { db } = app;
  for (const table of ['pm_projects', 'pm_sections', 'pm_statuses', 'tasks']) {
    const column = table === 'tasks' ? 'title' : 'name';
    for (const row of db.all<{ id: string; label: string }>(`SELECT id, ${column} AS label FROM ${table} WHERE location_id = ?`, locationId)) {
      if (Object.hasOwn(PROJECT_TEXT, row.label)) db.update(table, row.id, { [column]: PROJECT_TEXT[row.label] });
    }
  }
}

export function localizeDemoReports(app: App, locationId: string) {
  for (const row of app.db.all<{ id: string; name: string; widgets: string }>('SELECT id, name, widgets FROM report_dashboards WHERE location_id = ?', locationId)) {
    const widgets = JSON.parse(row.widgets) as { title: string }[];
    for (const widget of widgets) widget.title = REPORT_TEXT[widget.title] ?? widget.title;
    app.db.update('report_dashboards', row.id, { name: REPORT_TEXT[row.name] ?? row.name, widgets });
  }
}

export const CART_COPY: Record<string, string> = {
  'Dein Warenkorb wartet auf dich.': 'Your shopping cart is waiting.',
  'FAST GESCHAFFT': 'ALMOST THERE', 'Dein Warenkorb wartet': 'Your cart is waiting',
  'Hallo {{contact.first_name|du}}, du warst gerade dabei, „{{event.product_name|dein Produkt}}“ zu bestellen. Mit einem Klick geht es dort weiter, wo du aufgehört hast.':
    'Hi {{contact.first_name|there}}, you started an order for {{event.product_name|your product}}. Pick up where you left off with one click.',
  'Jetzt abschließen': 'Complete your order', 'Gut zu wissen': 'Good to know',
  '✓ Sichere Bezahlung': '✓ Secure payment', '✓ Sofort startklar nach dem Kauf': '✓ Get started immediately after purchase',
  '✓ Bei Fragen helfen wir dir gern': '✓ We are happy to answer your questions',
  'Du erhältst diese E-Mail, weil du dich bei uns angemeldet hast.': 'You received this email because you signed up with us.',
  'Wir beantworten, was dich noch zögern lässt.': 'Get answers before you order.', 'Noch unsicher?': 'Still deciding?',
  'Hallo {{contact.first_name|du}}, vielleicht hast du dir noch eine Frage gestellt, bevor du bestellst. Hier sind die Antworten auf die häufigsten.':
    'Hi {{contact.first_name|there}}, here are answers to a few common questions before you order.',
  'Passt das zu mir?': 'Is this right for me?',
  'Ja, wenn du eine einfache Lösung suchst. Antworte uns kurz, wir beraten dich ehrlich.': 'Yes, if you need a simple solution. Reply for candid advice.',
  'Was, wenn es nicht passt?': 'What if it is not a good fit?',
  'Du hast 14 Tage Zeit, es dir in Ruhe anzusehen. Ohne Wenn und Aber.': 'You have 14 days to try it, no questions asked.',
  'Zurück zu meiner Bestellung': 'Back to my order', 'Danach lassen wir dich in Ruhe.': 'This is our final reminder.',
  'Das ist unsere letzte Erinnerung': 'One last reminder',
  'Hallo {{contact.first_name|du}}, wir möchten dich nicht nerven. Deshalb ist das hier die letzte E-Mail zu „{{event.product_name|deiner Bestellung}}“.':
    'Hi {{contact.first_name|there}}, this is our last email about {{event.product_name|your order}}.',
  'Doch noch bestellen': 'Place my order', 'Wenn du kein Interesse mehr hast, musst du nichts tun. Wir wünschen dir alles Gute!':
    'If you are no longer interested, no action is needed. All the best!',
};
