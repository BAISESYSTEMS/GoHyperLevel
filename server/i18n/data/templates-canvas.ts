import type { DataDict } from '../data.js';

/**
 * The canvas templates as the API lists them (GET /api/canvas/templates): name, description, category. Keys: the German
 * texts in server/services/canvas-templates.ts; see server/i18n/data.ts. The web app's own pickers translate the same
 * texts with the canvas catalogs (web/src/i18n/en|es/canvas.ts) – the wording here is the same. The elements a template
 * draws stay German.
 */
export const CANVAS_TEMPLATE_TEXTS: DataDict = {
  name: 'CANVAS_TEMPLATE_TEXTS',
  en: {
    Brainstorming: 'Brainstorming',
    Prozesse: 'Processes',
    Strategie: 'Strategy',
    Design: 'Design',
    Mindmap: 'Mind map',
    'Zentrales Thema mit Ästen – zum Sammeln von Ideen.': 'A central topic with branches – for collecting ideas.',
    Flussdiagramm: 'Flowchart',
    'Ablauf mit Entscheidungen – Start, Schritte, Ja/Nein.': 'A process with decisions – start, steps, yes/no.',
    'Customer Journey': 'Customer journey',
    'Phasen, Berührungspunkte, Gefühle und Chancen.': 'Stages, touchpoints, feelings and opportunities.',
    'Funnel-Plan': 'Funnel plan',
    'Seiten des Funnels als Rahmen – daraus lassen sich Funnel-Seiten anlegen.': 'The pages of the funnel as frames – funnel pages can be created from them.',
    Vertriebsprozess: 'Sales process',
    'Vom Lead bis zum Abschluss mit Verantwortlichen.': 'From lead to close, with the people responsible.',
    Organigramm: 'Org chart',
    'Team-Struktur von oben nach unten.': 'Team structure from top to bottom.',
    'SWOT-Analyse': 'SWOT analysis',
    'Stärken, Schwächen, Chancen, Risiken.': 'Strengths, weaknesses, opportunities, threats.',
    Kanban: 'Kanban',
    'Offen, In Arbeit, Erledigt – mit Notizen, die zu Aufgaben werden.': 'Open, in progress, done – with notes that turn into tasks.',
    'Wireframe-Kit': 'Wireframe kit',
    'Desktop- und Mobile-Rahmen mit Navigation, Hero, Karten und Formular.': 'Desktop and mobile frames with navigation, hero, cards and form.',
    'Social-Post-Layouts': 'Social post layouts',
    'Quadrat, Hochformat und Querformat – fertig für den Social Planner.': 'Square, portrait and landscape – ready for the Social Planner.',
  },
  es: {
    Brainstorming: 'Lluvia de ideas',
    Prozesse: 'Procesos',
    Strategie: 'Estrategia',
    Design: 'Diseño',
    Mindmap: 'Mapa mental',
    'Zentrales Thema mit Ästen – zum Sammeln von Ideen.': 'Un tema central con ramas, para recopilar ideas.',
    Flussdiagramm: 'Diagrama de flujo',
    'Ablauf mit Entscheidungen – Start, Schritte, Ja/Nein.': 'Un proceso con decisiones: inicio, pasos, sí/no.',
    'Customer Journey': 'Recorrido del cliente',
    'Phasen, Berührungspunkte, Gefühle und Chancen.': 'Fases, puntos de contacto, emociones y oportunidades.',
    'Funnel-Plan': 'Plan de embudo',
    'Seiten des Funnels als Rahmen – daraus lassen sich Funnel-Seiten anlegen.': 'Las páginas del embudo como marcos; a partir de ellos se pueden crear páginas de embudo.',
    Vertriebsprozess: 'Proceso de ventas',
    'Vom Lead bis zum Abschluss mit Verantwortlichen.': 'Desde el lead hasta el cierre, con sus responsables.',
    Organigramm: 'Organigrama',
    'Team-Struktur von oben nach unten.': 'Estructura del equipo de arriba abajo.',
    'SWOT-Analyse': 'Análisis DAFO',
    'Stärken, Schwächen, Chancen, Risiken.': 'Fortalezas, debilidades, oportunidades y amenazas.',
    Kanban: 'Kanban',
    'Offen, In Arbeit, Erledigt – mit Notizen, die zu Aufgaben werden.': 'Abierto, en curso, hecho, con notas que se convierten en tareas.',
    'Wireframe-Kit': 'Kit de wireframes',
    'Desktop- und Mobile-Rahmen mit Navigation, Hero, Karten und Formular.': 'Marcos de escritorio y móvil con navegación, hero, tarjetas y formulario.',
    'Social-Post-Layouts': 'Diseños de publicaciones sociales',
    'Quadrat, Hochformat und Querformat – fertig für den Social Planner.': 'Cuadrado, vertical y horizontal, listos para el Social Planner.',
  },
};
