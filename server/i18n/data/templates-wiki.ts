import type { DataDict } from '../data.js';

/**
 * Wiki, the template picker of "Neue Seite" (GET /api/wiki/templates). Keys: the German names and descriptions in
 * server/services/wiki-templates.ts; see server/i18n/data.ts. The pages a template creates (title, body) stay German.
 */
export const WIKI_TEMPLATE_TEXTS: DataDict = {
  name: 'WIKI_TEMPLATE_TEXTS',
  en: {
    'Meeting-Notizen': 'Meeting notes',
    'Agenda, Notizen, Entscheidungen und Aufgaben für ein Meeting.': 'Agenda, notes, decisions and tasks for a meeting.',
    'Prozess / SOP': 'Process / SOP',
    'Eine Standardarbeitsanweisung: Zweck, Schritte, Checkliste und häufige Fehler.': 'A standard operating procedure: purpose, steps, checklist and common mistakes.',
    'Projekt-Briefing': 'Project brief',
    'Ziel, Umfang, Meilensteine und Risiken auf einer Seite.': 'Goal, scope, milestones and risks on one page.',
    'Onboarding-Handbuch': 'Onboarding handbook',
    'Willkommensseite mit drei Unterseiten: erste Woche, Tools & Zugänge, Team & Kultur.': 'Welcome page with three subpages: first week, tools & access, team & culture.',
    'Leere Seite': 'Blank page',
    'Ohne Vorgabe starten.': 'Start from scratch.',
  },
  es: {
    'Meeting-Notizen': 'Notas de reunión',
    'Agenda, Notizen, Entscheidungen und Aufgaben für ein Meeting.': 'Agenda, notas, decisiones y tareas de una reunión.',
    'Prozess / SOP': 'Proceso / SOP',
    'Eine Standardarbeitsanweisung: Zweck, Schritte, Checkliste und häufige Fehler.': 'Un procedimiento operativo estándar: objetivo, pasos, lista de verificación y errores frecuentes.',
    'Projekt-Briefing': 'Briefing de proyecto',
    'Ziel, Umfang, Meilensteine und Risiken auf einer Seite.': 'Objetivo, alcance, hitos y riesgos en una sola página.',
    'Onboarding-Handbuch': 'Manual de onboarding',
    'Willkommensseite mit drei Unterseiten: erste Woche, Tools & Zugänge, Team & Kultur.': 'Página de bienvenida con tres subpáginas: primera semana, herramientas y accesos, equipo y cultura.',
    'Leere Seite': 'Página en blanco',
    'Ohne Vorgabe starten.': 'Empieza desde cero.',
  },
};
