import type { DataDict } from '../data.js';

/**
 * Project planning, the built-in project templates in the "Neues Projekt" dialog and the template list of the project
 * settings (GET /api/pm/templates). Keys: the German descriptions in server/services/pm-templates.ts; see
 * server/i18n/data.ts. The names stay German in the answer (the web sends the name of the chosen template as the name of
 * the new project) and are translated where the web shows them (catalog `pm`).
 */
export const PM_TEMPLATE_TEXTS: DataDict = {
  name: 'PM_TEMPLATE_TEXTS',
  en: {
    'Vom unterschriebenen Vertrag bis zur Übergabe: Briefing, Zugänge, Kick-off, Einrichtung, Schulung, Abnahme.': 'From the signed contract to the handover: briefing, access, kick-off, setup, training, sign-off.',
    'Konzept, Design, Entwicklung, Inhalte und Go-live – mit Kundenfreigaben und Abhängigkeiten.': 'Concept, design, development, content and go-live – with client approvals and dependencies.',
  },
  es: {
    'Vom unterschriebenen Vertrag bis zur Übergabe: Briefing, Zugänge, Kick-off, Einrichtung, Schulung, Abnahme.': 'Del contrato firmado a la entrega: briefing, accesos, kick-off, configuración, formación y aceptación.',
    'Konzept, Design, Entwicklung, Inhalte und Go-live – mit Kundenfreigaben und Abhängigkeiten.': 'Concepto, diseño, desarrollo, contenidos y lanzamiento – con aprobaciones del cliente y dependencias.',
  },
};
