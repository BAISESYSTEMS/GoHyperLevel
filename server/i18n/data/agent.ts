/**
 * The built-in agent as the web app shows it (server/modules/agent.ts: DEFAULT_AGENT, DEFAULT_STARTERS): its
 * description, the starter questions of the chat panel and the name of a deleted agent in the usage list. The
 * German original stays the stored value; only the answer to the web app is translated (server/i18n/data.ts).
 */

import type { DataDict } from '../data.js';

export const AGENT_TEXTS: DataDict = {
  name: 'AGENT_TEXTS',
  en: {
    'Allround-Assistent für das ganze CRM: findet, fasst zusammen, legt an und erledigt Aufgaben im Auftrag des Nutzers.':
      'All-round assistant for the whole CRM: finds, summarizes, creates and completes tasks on the user’s behalf.',
    'Was ist heute wichtig?': 'What matters today?',
    'Fasse die ungelesenen Nachrichten zusammen': 'Summarize the unread messages',
    'Welche Deals stehen kurz vor dem Abschluss?': 'Which deals are about to close?',
    'Lege eine Aufgabe für morgen an': 'Create a task for tomorrow',
    'Gelöschter Agent': 'Deleted agent',
  },
  es: {
    'Allround-Assistent für das ganze CRM: findet, fasst zusammen, legt an und erledigt Aufgaben im Auftrag des Nutzers.':
      'Asistente polivalente para todo el CRM: busca, resume, crea y completa tareas en nombre del usuario.',
    'Was ist heute wichtig?': '¿Qué es importante hoy?',
    'Fasse die ungelesenen Nachrichten zusammen': 'Resume los mensajes no leídos',
    'Welche Deals stehen kurz vor dem Abschluss?': '¿Qué deals están a punto de cerrarse?',
    'Lege eine Aufgabe für morgen an': 'Crea una tarea para mañana',
    'Gelöschter Agent': 'Agente eliminado',
  },
};
