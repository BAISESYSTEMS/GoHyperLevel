import type { DataDict } from '../data.js';

/**
 * AI agents, the template gallery "Vorlagen" (GET /api/agents/templates). Keys: the German names, descriptions and
 * suggested automations in server/services/agent-templates.ts; see server/i18n/data.ts. Instructions and starter prompts
 * are prompts for the AI model and stay German, as does the agent a template creates.
 */
export const AGENT_TEMPLATE_TEXTS: DataDict = {
  name: 'AGENT_TEMPLATE_TEXTS',
  en: {
    'Vertriebs-Assistent': 'Sales assistant',
    'Behält Leads und Deals im Blick, schlägt nächste Schritte vor, legt Aufgaben an und schreibt Follow-ups.': 'Keeps an eye on leads and deals, suggests next steps, creates tasks and writes follow-ups.',
    'Täglich 8 Uhr: „Was ist heute im Vertrieb wichtig?“ als Benachrichtigung.': 'Daily at 8 am: “What matters in sales today?” as a notification.',
    'Support-Agent': 'Support agent',
    'Beantwortet Kundenanfragen mit dem Wissen aus Hilfe-Artikeln und FAQ, legt Tickets an und eskaliert.': 'Answers customer enquiries with the knowledge from help articles and FAQs, creates tickets and escalates.',
    'Als Auto-Antwort im Posteingang (Entwürfe) – Freigabe durch das Team.': 'As an auto-reply in the inbox (drafts) – approved by the team.',
    'Social-Media-Manager': 'Social media manager',
    'Plant Social-Posts, schreibt Varianten für die Kanäle und recycelt Inhalte – immer als Entwurf zur Freigabe.': 'Plans social posts, writes variants for each channel and recycles content – always as a draft for approval.',
    'Wöchentlich Montag 9 Uhr: „Schlage den Redaktionsplan für diese Woche vor“.': 'Weekly on Monday at 9 am: “Suggest this week’s content plan”.',
    'Projekt-Manager': 'Project manager',
    'Hält Projekte, Aufgaben und Deadlines zusammen, erstellt Statusberichte und erinnert an Überfälliges.': 'Keeps projects, tasks and deadlines together, writes status reports and reminds you of anything overdue.',
    'Freitags 15 Uhr: Wochenbericht als E-Mail.': 'Fridays at 3 pm: weekly report by email.',
    'Rechnungs-Assistent': 'Invoice assistant',
    'Findet offene und überfällige Rechnungen, bereitet Zahlungserinnerungen vor und gleicht mit der Buchhaltung ab.': 'Finds open and overdue invoices, prepares payment reminders and reconciles with accounting.',
    'Montags 8 Uhr: „Überfällige Rechnungen“ als Aufgabe.': 'Mondays at 8 am: “Overdue invoices” as a task.',
    'Onboarding-Coach': 'Onboarding coach',
    'Erklärt neuen Teammitgliedern die Software, öffnet die richtigen Seiten und richtet Schritt für Schritt ein.': 'Explains the software to new team members, opens the right pages and sets things up step by step.',
    'Daten-Aufräumer': 'Data cleaner',
    'Findet Dubletten, unvollständige Kontakte und verwaiste Deals – und räumt nach Freigabe auf.': 'Finds duplicates, incomplete contacts and orphaned deals – and cleans up after approval.',
    'Monatlich: Bericht „Datenqualität“ als Aufgabe.': 'Monthly: “Data quality” report as a task.',
    'Lead-Recherche': 'Lead research',
    'Recherchiert Firmen und Ansprechpartner auf deren Websites und ergänzt Kontakte und Firmen im CRM.': 'Researches companies and contact persons on their websites and completes contacts and companies in the CRM.',
  },
  es: {
    'Vertriebs-Assistent': 'Asistente de ventas',
    'Behält Leads und Deals im Blick, schlägt nächste Schritte vor, legt Aufgaben an und schreibt Follow-ups.': 'Vigila leads y oportunidades, sugiere los siguientes pasos, crea tareas y escribe seguimientos.',
    'Täglich 8 Uhr: „Was ist heute im Vertrieb wichtig?“ als Benachrichtigung.': 'Cada día a las 8:00: “¿Qué es importante hoy en ventas?” como notificación.',
    'Support-Agent': 'Agente de soporte',
    'Beantwortet Kundenanfragen mit dem Wissen aus Hilfe-Artikeln und FAQ, legt Tickets an und eskaliert.': 'Responde consultas de clientes con el conocimiento de los artículos de ayuda y las FAQ, crea tickets y escala.',
    'Als Auto-Antwort im Posteingang (Entwürfe) – Freigabe durch das Team.': 'Como respuesta automática en la bandeja de entrada (borradores) – con aprobación del equipo.',
    'Social-Media-Manager': 'Gestor de redes sociales',
    'Plant Social-Posts, schreibt Varianten für die Kanäle und recycelt Inhalte – immer als Entwurf zur Freigabe.': 'Planifica publicaciones en redes, escribe variantes para cada canal y recicla contenidos – siempre como borrador para aprobar.',
    'Wöchentlich Montag 9 Uhr: „Schlage den Redaktionsplan für diese Woche vor“.': 'Cada lunes a las 9:00: “Propón el calendario editorial de esta semana”.',
    'Projekt-Manager': 'Gestor de proyectos',
    'Hält Projekte, Aufgaben und Deadlines zusammen, erstellt Statusberichte und erinnert an Überfälliges.': 'Mantiene al día proyectos, tareas y plazos, crea informes de estado y recuerda lo que está vencido.',
    'Freitags 15 Uhr: Wochenbericht als E-Mail.': 'Los viernes a las 15:00: informe semanal por correo.',
    'Rechnungs-Assistent': 'Asistente de facturas',
    'Findet offene und überfällige Rechnungen, bereitet Zahlungserinnerungen vor und gleicht mit der Buchhaltung ab.': 'Encuentra facturas abiertas y vencidas, prepara recordatorios de pago y concilia con la contabilidad.',
    'Montags 8 Uhr: „Überfällige Rechnungen“ als Aufgabe.': 'Los lunes a las 8:00: “Facturas vencidas” como tarea.',
    'Onboarding-Coach': 'Coach de onboarding',
    'Erklärt neuen Teammitgliedern die Software, öffnet die richtigen Seiten und richtet Schritt für Schritt ein.': 'Explica el software a los nuevos miembros del equipo, abre las páginas adecuadas y lo configura todo paso a paso.',
    'Daten-Aufräumer': 'Limpiador de datos',
    'Findet Dubletten, unvollständige Kontakte und verwaiste Deals – und räumt nach Freigabe auf.': 'Encuentra duplicados, contactos incompletos y oportunidades huérfanas – y limpia tras tu aprobación.',
    'Monatlich: Bericht „Datenqualität“ als Aufgabe.': 'Cada mes: informe “Calidad de datos” como tarea.',
    'Lead-Recherche': 'Investigación de leads',
    'Recherchiert Firmen und Ansprechpartner auf deren Websites und ergänzt Kontakte und Firmen im CRM.': 'Investiga empresas y personas de contacto en sus sitios web y completa los contactos y las empresas en el CRM.',
  },
};
