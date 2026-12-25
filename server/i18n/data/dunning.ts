import { dataText, localizeErrors, type DataDict, type DataLang } from '../data.js';
import { UI_INTL } from '../lang.js';

/**
 * Failed subscription payments (billing → payment failures; server/modules/dunning.ts, dunning-billing.ts): what happened in a
 * case, line by line, and why it ended. A reason somebody typed, names and Stripe's own messages stay as they are.
 * Keys: the German texts in those files; see server/i18n/data.ts.
 */
export const DUNNING_TEXTS: DataDict = {
  name: 'DUNNING_TEXTS',
  en: {
    // a payment failed
    'Zahlung braucht eine Bestätigung (z. B. 3-D Secure)': 'The payment needs to be confirmed (e.g. 3-D Secure)',
    'Versuch {v0}': 'Attempt {v0}',
    'Versuch {v0}, nächster {v1}': 'Attempt {v0}, the next one on {v1}',
    'Versuch {v0}, Stripe versucht es nicht mehr': 'Attempt {v0}; Stripe will not try again',
    'Von Hand erneut versucht': 'Tried again by hand',
    'Eigener Versuch an Tag {v0}': 'Own attempt on day {v0}',
    // messages to the customer: the channels and who sent it
    '{v0} (manuell)': '{v0} (by hand)',
    'Kein Kanal erreichbar': 'No channel available',
    // why a case failed, and what became of the access
    'Stripe versucht es nicht mehr': 'Stripe will not try again',
    'Stripe versucht es nicht mehr; Zugang: {v0}': 'Stripe will not try again; access: {v0}',
    'Abo unbezahlt': 'Subscription unpaid',
    'Abo unbezahlt; Zugang: {v0}': 'Subscription unpaid; access: {v0}',
    'Abo beendet': 'Subscription ended',
    'Abo beendet; Zugang: {v0}': 'Subscription ended; access: {v0}',
    'Stripe hat das Abo beendet': 'Stripe ended the subscription',
    'Stripe hat das Abo beendet; Zugang: {v0}': 'Stripe ended the subscription; access: {v0}',
    'Ratenplan ausgefallen': 'Payment plan defaulted',
    'Ratenplan ausgefallen; Zugang: {v0}': 'Payment plan defaulted; access: {v0}',
    '{v0} Tage nach dem ersten Fehlschlag': '{v0} days after the first failure',
    '{v0} Tage nach dem ersten Fehlschlag; Zugang: {v1}': '{v0} days after the first failure; access: {v1}',
    active: 'active',
    paused: 'paused',
    revoked: 'revoked',
    'Abo bei Stripe beendet': 'Subscription ended at Stripe',
    // closed without a payment
    'Abo gekündigt': 'Subscription cancelled',
    'von Hand geschlossen': 'closed by hand',
    // paid after all
    'Zahlung eingegangen': 'Payment received',
    'Zahlung eingegangen, Zugang wieder aktiv': 'Payment received, access is active again',
    'Abo wieder aktiv': 'Subscription is active again',
    'Abo wieder aktiv, Zugang wieder aktiv': 'Subscription and access are active again',
    'Neue Zahlungsmethode gespeichert': 'New payment method saved',
  },
  es: {
    // a payment failed
    'Zahlung braucht eine Bestätigung (z. B. 3-D Secure)': 'El pago necesita una confirmación (p. ej., 3-D Secure)',
    'Versuch {v0}': 'Intento {v0}',
    'Versuch {v0}, nächster {v1}': 'Intento {v0}, el próximo el {v1}',
    'Versuch {v0}, Stripe versucht es nicht mehr': 'Intento {v0}; Stripe no lo intentará más',
    'Von Hand erneut versucht': 'Reintentado a mano',
    'Eigener Versuch an Tag {v0}': 'Intento propio el día {v0}',
    // messages to the customer: the channels and who sent it
    '{v0} (manuell)': '{v0} (a mano)',
    'Kein Kanal erreichbar': 'Ningún canal disponible',
    // why a case failed, and what became of the access
    'Stripe versucht es nicht mehr': 'Stripe no lo intentará más',
    'Stripe versucht es nicht mehr; Zugang: {v0}': 'Stripe no lo intentará más; acceso: {v0}',
    'Abo unbezahlt': 'Suscripción impagada',
    'Abo unbezahlt; Zugang: {v0}': 'Suscripción impagada; acceso: {v0}',
    'Abo beendet': 'Suscripción finalizada',
    'Abo beendet; Zugang: {v0}': 'Suscripción finalizada; acceso: {v0}',
    'Stripe hat das Abo beendet': 'Stripe ha finalizado la suscripción',
    'Stripe hat das Abo beendet; Zugang: {v0}': 'Stripe ha finalizado la suscripción; acceso: {v0}',
    'Ratenplan ausgefallen': 'Plan de pago a plazos impagado',
    'Ratenplan ausgefallen; Zugang: {v0}': 'Plan de pago a plazos impagado; acceso: {v0}',
    '{v0} Tage nach dem ersten Fehlschlag': '{v0} días después del primer fallo',
    '{v0} Tage nach dem ersten Fehlschlag; Zugang: {v1}': '{v0} días después del primer fallo; acceso: {v1}',
    active: 'activo',
    paused: 'en pausa',
    revoked: 'retirado',
    'Abo bei Stripe beendet': 'Suscripción finalizada en Stripe',
    // closed without a payment
    'Abo gekündigt': 'Suscripción cancelada',
    'von Hand geschlossen': 'cerrado a mano',
    // paid after all
    'Zahlung eingegangen': 'Pago recibido',
    'Zahlung eingegangen, Zugang wieder aktiv': 'Pago recibido, el acceso vuelve a estar activo',
    'Abo wieder aktiv': 'La suscripción vuelve a estar activa',
    'Abo wieder aktiv, Zugang wieder aktiv': 'La suscripción y el acceso vuelven a estar activos',
    'Neue Zahlungsmethode gespeichert': 'Nuevo método de pago guardado',
  },
};

/** What the server writes when it closes a case; every other reason was typed by a person. */
const CLOSED = new Set(['Abo gekündigt', 'von Hand geschlossen']);
/** These lines hold the message of a provider or of the app itself. */
const MESSAGES = new Set(['message_failed', 'cancel_failed', 'retry_failed']);
/** "nächster 5.11.2026": the day of the next attempt, as the server writes it. */
const NEXT = /(, nächster )(\d{1,2})\.(\d{1,2})\.(\d{4})$/;

function eventText(kind: string, detail: string, lang: DataLang): string {
  if (kind === 'access_on' || kind === 'access_off') return detail; // who did it
  if (kind === 'closed') return CLOSED.has(detail) ? dataText(detail, lang, DUNNING_TEXTS) : detail;
  const de = detail.replace(NEXT, (_, next: string, d: string, m: string, y: string) => next + new Date(Date.UTC(Number(y), Number(m) - 1, Number(d))).toLocaleDateString(UI_INTL[lang], { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' }));
  const own = dataText(de, lang, DUNNING_TEXTS);
  return own === detail && MESSAGES.has(kind) ? localizeErrors({ error: detail }, lang).error : own;
}

/** A case for the web app: why it ended and its history (`events`, where the answer has it) in the app's language. */
export function localizeCase<T extends { status: string; closed_reason: string; events?: { kind: string; detail: string }[] }>(c: T, lang: DataLang | null): T {
  if (!lang) return c;
  return {
    ...c,
    closed_reason: c.status === 'closed' && !CLOSED.has(c.closed_reason) ? c.closed_reason : dataText(c.closed_reason, lang, DUNNING_TEXTS),
    ...(c.events ? { events: c.events.map((e) => ({ ...e, detail: eventText(e.kind, e.detail, lang) })) } : {}),
  };
}
