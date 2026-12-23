import type { DataDict } from '../data.js';

/**
 * Funnels & Websites → "Mit KI erstellen" (GET /api/site-ai/status): the suggestions shown as chips above the brief.
 * Picking one copies it into the brief's free text, which goes to the AI as the person's own words, so a translated
 * suggestion simply asks for the same page in the person's language. Keys: EXAMPLES in server/modules/site-ai.ts;
 * see server/i18n/data.ts. The style list of the same answer uses templates-sites.ts, the readiness reason
 * status.ts (AI_PROBLEM_TEXTS).
 */
export const SITE_AI_STATUS_TEXTS: DataDict = {
  name: 'SITE_AI_STATUS_TEXTS',
  en: {
    'Landingpage für meinen Malerbetrieb in Köln: kostenloses Angebot für Innenanstrich anfordern.': 'Landing page for my painting business in Cologne: request a free quote for interior painting.',
    'Funnel für einen Online-Kurs „Social Media für Handwerker“: Opt-in für ein Gratis-Video, dann Verkaufsseite und Danke-Seite.': 'Funnel for an online course “Social media for tradespeople”: opt-in for a free video, then a sales page and a thank-you page.',
    'Website für eine Physiotherapie-Praxis mit Leistungen, Team, Kontakt und Online-Terminbuchung.': 'Website for a physiotherapy practice with services, team, contact and online appointment booking.',
    'Landingpage für ein kostenloses Webinar über Steuern sparen für Selbstständige.': 'Landing page for a free webinar on saving tax for the self-employed.',
  },
  es: {
    'Landingpage für meinen Malerbetrieb in Köln: kostenloses Angebot für Innenanstrich anfordern.': 'Landing page para mi empresa de pintura en Colonia: solicitar un presupuesto gratuito de pintura interior.',
    'Funnel für einen Online-Kurs „Social Media für Handwerker“: Opt-in für ein Gratis-Video, dann Verkaufsseite und Danke-Seite.': 'Embudo para un curso online “Redes sociales para profesionales de oficios”: opt-in para un vídeo gratuito, luego página de venta y página de agradecimiento.',
    'Website für eine Physiotherapie-Praxis mit Leistungen, Team, Kontakt und Online-Terminbuchung.': 'Sitio web para una consulta de fisioterapia con servicios, equipo, contacto y reserva de citas online.',
    'Landingpage für ein kostenloses Webinar über Steuern sparen für Selbstständige.': 'Landing page para un webinar gratuito sobre cómo ahorrar impuestos para autónomos.',
  },
};
