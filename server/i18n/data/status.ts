import type { DataDict } from '../data.js';

/**
 * Status lines and labels the server sends to several screens: the missing telephony setup (calls, academy,
 * settings/telephony; server/modules/telephony.ts, browser-phone.ts), the phone agent's voices
 * (server/services/voice-ai.ts), payment methods (settings/stripe; server/services/pay-*.ts), invoice number ranges and
 * tax treatments (settings/billing; server/services/invoice-model.ts), record types of associations (properties;
 * server/modules/associations.ts, companies.ts) and lead-scoring events (server/services/lead-scoring.ts).
 * Keys: the German texts in those files; see server/i18n/data.ts.
 */
export const STATUS_TEXTS: DataDict = {
  name: 'STATUS_TEXTS',
  en: {
    // telephony: what is still missing (Account SID, Auth Token, API Key SID … stay as Twilio names them)
    'Twilio-Nummer': 'Twilio number',
    'Weiterleitungsnummer (dein Handy)': 'Forwarding number (your mobile)',
    // AI phone agent: Twilio's German voices
    'Vicki – weiblich (Amazon Polly, neural)': 'Vicki – female (Amazon Polly, neural)',
    'Daniel – männlich (Amazon Polly, neural)': 'Daniel – male (Amazon Polly, neural)',
    'Google Neural2 F – weiblich': 'Google Neural2 F – female',
    'Google Neural2 C – weiblich': 'Google Neural2 C – female',
    'Google Neural2 B – männlich': 'Google Neural2 B – male',
    'Google Neural2 D – männlich': 'Google Neural2 D – male',
    'Google WaveNet F – weiblich': 'Google WaveNet F – female',
    'Google WaveNet B – männlich': 'Google WaveNet B – male',
    // payment methods (Stripe, PayPal, Mollie)
    Karte: 'Card',
    'SEPA-Lastschrift': 'SEPA direct debit',
    'Später bezahlen': 'Pay Later',
    Kreditkarte: 'Credit card',
    'SEPA-Überweisung': 'SEPA bank transfer',
    'PayPal (über Mollie)': 'PayPal (via Mollie)',
    // invoices: number ranges and tax treatments
    Rechnungen: 'Invoices',
    'Gutschriften / Rechnungskorrekturen': 'Credit notes / invoice corrections',
    Stornorechnungen: 'Cancellation invoices',
    Angebote: 'Quotes',
    'Regelbesteuerung (19 % / 7 %)': 'Standard taxation (19 % / 7 %)',
    'Kleinunternehmer (§ 19 UStG)': 'Small business (§ 19 UStG)',
    'Reverse Charge (Steuerschuldner ist der Empfänger)': 'Reverse charge (the recipient owes the VAT)',
    'Innergemeinschaftliche Lieferung (steuerfrei)': 'Intra-EU supply (tax-exempt)',
    'Ausfuhrlieferung in ein Drittland (steuerfrei)': 'Export to a non-EU country (tax-exempt)',
    'Sonstige Steuerbefreiung (§ 4 UStG)': 'Other tax exemption (§ 4 UStG)',
    // record types that can be linked (associations)
    Kontakt: 'Contact',
    Kontakte: 'Contacts',
    Deal: 'Deal',
    Deals: 'Deals',
    Aufgabe: 'Task',
    Aufgaben: 'Tasks',
    Firma: 'Company',
    Firmen: 'Companies',
    // lead scoring: events that give points
    'E-Mail geöffnet': 'Email opened',
    'Link in E-Mail geklickt': 'Email link clicked',
    'Formular ausgefüllt': 'Form submitted',
    'Seitenbesuch (Attribution)': 'Page visit (attribution)',
    'Termin gebucht': 'Appointment booked',
    'Nachricht erhalten (jeder Kanal)': 'Message received (any channel)',
    'Live-Chat-Nachricht': 'Live chat message',
    'WhatsApp-Nachricht': 'WhatsApp message',
    'SMS erhalten': 'SMS received',
    'E-Mail-Antwort erhalten': 'Email reply received',
    'Telefonat geführt': 'Phone call completed',
    'Deal angelegt': 'Deal created',
    // own domains: what the server's domain agent reports (deploy/examples/nginx-domain-agent) and the check of a customer's domain (server/modules/cloud-sites.ts)
    'DNS zeigt noch nicht auf {v0} (gefunden: {v1})': 'DNS does not point to {v0} yet (found: {v1})',
    'diesen Server': 'this server',
    nichts: 'nothing',
    'Die Domain ist auf dem Server schon von einer anderen Seite belegt.': 'Another site on the server already uses this domain.',
    'HTTPS aktiv: {v0}': 'HTTPS active: {v0}',
    'nginx-Konfiguration abgelehnt: {v0}': 'nginx configuration rejected: {v0}',
    'Zertifikat fehlgeschlagen: {v0}': 'Certificate failed: {v0}',
    'Domain bestätigen: TXT-Eintrag „{v0}“ mit dem Wert „{v1}“ anlegen. Die Seite startet nach der Prüfung (alle 10 Minuten oder sofort per „aktualisieren“).': 'Verify the domain: create the TXT record “{v0}” with the value “{v1}”. The site starts after the check (every 10 minutes, or right away with “refresh”).',
    // the planning project as an association type
    'Projekt (Planung)': 'Project (planning)',
    'Projekte (Planung)': 'Projects (planning)',
  },
  es: {
    // telephony: what is still missing (Account SID, Auth Token, API Key SID … stay as Twilio names them)
    'Twilio-Nummer': 'Número de Twilio',
    'Weiterleitungsnummer (dein Handy)': 'Número de desvío (tu móvil)',
    // AI phone agent: Twilio's German voices
    'Vicki – weiblich (Amazon Polly, neural)': 'Vicki – voz femenina (Amazon Polly, neural)',
    'Daniel – männlich (Amazon Polly, neural)': 'Daniel – voz masculina (Amazon Polly, neural)',
    'Google Neural2 F – weiblich': 'Google Neural2 F – voz femenina',
    'Google Neural2 C – weiblich': 'Google Neural2 C – voz femenina',
    'Google Neural2 B – männlich': 'Google Neural2 B – voz masculina',
    'Google Neural2 D – männlich': 'Google Neural2 D – voz masculina',
    'Google WaveNet F – weiblich': 'Google WaveNet F – voz femenina',
    'Google WaveNet B – männlich': 'Google WaveNet B – voz masculina',
    // payment methods (Stripe, PayPal, Mollie)
    Karte: 'Tarjeta',
    'SEPA-Lastschrift': 'Adeudo directo SEPA',
    'Später bezahlen': 'Pagar más tarde',
    Kreditkarte: 'Tarjeta de crédito',
    'SEPA-Überweisung': 'Transferencia SEPA',
    'PayPal (über Mollie)': 'PayPal (a través de Mollie)',
    // invoices: number ranges and tax treatments
    Rechnungen: 'Facturas',
    'Gutschriften / Rechnungskorrekturen': 'Notas de crédito / facturas rectificativas',
    Stornorechnungen: 'Facturas de anulación',
    Angebote: 'Presupuestos',
    'Regelbesteuerung (19 % / 7 %)': 'Régimen general (19 % / 7 %)',
    'Kleinunternehmer (§ 19 UStG)': 'Pequeña empresa (§ 19 UStG)',
    'Reverse Charge (Steuerschuldner ist der Empfänger)': 'Inversión del sujeto pasivo (el destinatario debe el IVA)',
    'Innergemeinschaftliche Lieferung (steuerfrei)': 'Entrega intracomunitaria (exenta)',
    'Ausfuhrlieferung in ein Drittland (steuerfrei)': 'Exportación a un tercer país (exenta)',
    'Sonstige Steuerbefreiung (§ 4 UStG)': 'Otra exención fiscal (§ 4 UStG)',
    // record types that can be linked (associations)
    Kontakt: 'Contacto',
    Kontakte: 'Contactos',
    Deal: 'Oportunidad',
    Deals: 'Oportunidades',
    Aufgabe: 'Tarea',
    Aufgaben: 'Tareas',
    Firma: 'Empresa',
    Firmen: 'Empresas',
    // lead scoring: events that give points
    'E-Mail geöffnet': 'Correo abierto',
    'Link in E-Mail geklickt': 'Clic en un enlace del correo',
    'Formular ausgefüllt': 'Formulario enviado',
    'Seitenbesuch (Attribution)': 'Visita a la página (atribución)',
    'Termin gebucht': 'Cita reservada',
    'Nachricht erhalten (jeder Kanal)': 'Mensaje recibido (cualquier canal)',
    'Live-Chat-Nachricht': 'Mensaje del chat en vivo',
    'WhatsApp-Nachricht': 'Mensaje de WhatsApp',
    'SMS erhalten': 'SMS recibido',
    'E-Mail-Antwort erhalten': 'Respuesta por correo recibida',
    'Telefonat geführt': 'Llamada completada',
    'Deal angelegt': 'Oportunidad creada',
    // own domains: what the server's domain agent reports (deploy/examples/nginx-domain-agent) and the check of a customer's domain (server/modules/cloud-sites.ts)
    'DNS zeigt noch nicht auf {v0} (gefunden: {v1})': 'El DNS todavía no apunta a {v0} (encontrado: {v1})',
    'diesen Server': 'este servidor',
    nichts: 'nada',
    'Die Domain ist auf dem Server schon von einer anderen Seite belegt.': 'Otro sitio del servidor ya usa este dominio.',
    'HTTPS aktiv: {v0}': 'HTTPS activo: {v0}',
    'nginx-Konfiguration abgelehnt: {v0}': 'Configuración de nginx rechazada: {v0}',
    'Zertifikat fehlgeschlagen: {v0}': 'El certificado ha fallado: {v0}',
    'Domain bestätigen: TXT-Eintrag „{v0}“ mit dem Wert „{v1}“ anlegen. Die Seite startet nach der Prüfung (alle 10 Minuten oder sofort per „aktualisieren“).': 'Verifica el dominio: crea el registro TXT “{v0}” con el valor “{v1}”. El sitio se pone en marcha tras la comprobación (cada 10 minutos o al momento con “actualizar”).',
    // the planning project as an association type
    'Projekt (Planung)': 'Proyecto (planificación)',
    'Projekte (Planung)': 'Proyectos (planificación)',
  },
};

/** What changed between two versions of a workflow (diffSummary in server/modules/wfx-tools.ts), joined with " · ". */
export const VERSION_TEXTS: DataDict = {
  name: 'VERSION_TEXTS',
  en: {
    'Erste Version': 'First version',
    '{v0} Schritte': '{v0} steps',
    'Auslöser geändert': 'Trigger changed',
    '{v0} Schritt neu': '{v0} new step',
    '{v0} Schritte neu': '{v0} new steps',
    '{v0} entfernt': '{v0} removed',
    '{v0} geändert': '{v0} changed',
    'Einstellungen geändert': 'Settings changed',
    'Keine inhaltliche Änderung': 'No change to the content',
    'Version {v0} liegt jetzt als Entwurf bereit – prüfen und veröffentlichen.': 'Version {v0} is now ready as a draft – check it and publish it.',
  },
  es: {
    'Erste Version': 'Primera versión',
    '{v0} Schritte': '{v0} pasos',
    'Auslöser geändert': 'Disparador modificado',
    '{v0} Schritt neu': '{v0} paso nuevo',
    '{v0} Schritte neu': '{v0} pasos nuevos',
    '{v0} entfernt': 'eliminados: {v0}',
    '{v0} geändert': 'modificados: {v0}',
    'Einstellungen geändert': 'Configuración modificada',
    'Keine inhaltliche Änderung': 'Sin cambios de contenido',
    'Version {v0} liegt jetzt als Entwurf bereit – prüfen und veröffentlichen.': 'La versión {v0} ya está lista como borrador: revísala y publícala.',
  },
};

/**
 * Why the AI cannot work right now (app.services.aiReady in server/modules/ai-assistant.ts and the fallbacks of its
 * callers), sent as `ai_problem` to calls, reviews, werkstatt and settings/telephony. Translated once for every answer
 * in server/core/app.ts (send). Keys: the German texts of aiReady, budgetProblem (server/services/ai-context.ts) and
 * the callers' fallbacks.
 */
export const AI_PROBLEM_TEXTS: DataDict = {
  name: 'AI_PROBLEM_TEXTS',
  en: {
    'Der KI-Assistent ist aus.': 'The AI assistant is off.',
    'Kein {v0}-API-Schlüssel hinterlegt.': 'No {v0} API key added.',
    'Monatslimit des KI-Assistenten erreicht ({v0} von {v1} US-Dollar). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.':
      'The AI assistant’s monthly limit has been reached ({v0} of {v1} US dollars). You can raise the limit under Settings → AI assistant.',
    'Token-Limit des KI-Assistenten erreicht ({v0} von {v1}). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.':
      'The AI assistant’s token limit has been reached ({v0} of {v1}). You can raise the limit under Settings → AI assistant.',
    'Das Modul KI-Assistent fehlt.': 'The AI assistant module is missing.',
    'Der KI-Assistent ist nicht verfügbar.': 'The AI assistant is not available.',
    'Die KI ist nicht eingerichtet.': 'AI is not set up.',
    'Du hast in der letzten Stunde schon {v0} Fragen an die KI gestellt – bis dahin antworten feste Regeln.':
      'You have already asked the AI {v0} questions in the last hour – until then, fixed rules answer.',
    'Der KI-Agent ist nicht verfügbar.': 'The AI agent is not available.',
  },
  es: {
    'Der KI-Assistent ist aus.': 'El asistente de IA está desactivado.',
    'Kein {v0}-API-Schlüssel hinterlegt.': 'No hay ninguna clave de API de {v0} registrada.',
    'Monatslimit des KI-Assistenten erreicht ({v0} von {v1} US-Dollar). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.':
      'Se alcanzó el límite mensual del asistente de IA ({v0} de {v1} dólares estadounidenses). Puedes aumentarlo en Configuración → Asistente de IA.',
    'Token-Limit des KI-Assistenten erreicht ({v0} von {v1}). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.':
      'Se alcanzó el límite de tokens del asistente de IA ({v0} de {v1}). Puedes aumentarlo en Configuración → Asistente de IA.',
    'Das Modul KI-Assistent fehlt.': 'Falta el módulo del asistente de IA.',
    'Der KI-Assistent ist nicht verfügbar.': 'El asistente de IA no está disponible.',
    'Die KI ist nicht eingerichtet.': 'La IA no está configurada.',
    'Du hast in der letzten Stunde schon {v0} Fragen an die KI gestellt – bis dahin antworten feste Regeln.':
      'Ya hiciste {v0} preguntas a la IA en la última hora; mientras tanto responden reglas fijas.',
    'Der KI-Agent ist nicht verfügbar.': 'El agente de IA no está disponible.',
  },
};
