/**
 * Ereignis-Auslöser des Companions (docs/living-boards.md#ereignis-ausloser) – pure: the trigger registry, each trigger's words and
 * next action, and the routing rules (speak now / card / push / digest, rate limit, quiet hours). modules/companion-live.ts listens to
 * the app's events (contact.created, review.received, opportunity.status_changed, payment.failed) and scans what has no event
 * (unanswered messages, invoices that became overdue, appointments about to start, failed automation runs), then asks this file
 * what to say and where it goes. No database, no app – unit-tested in tests/companion-live.test.ts.
 *
 * Words for people may name a contact (they are spoken to the person who may see that record); a next action's prompt for the
 * HyperLevel Agent never carries third-party text – the record travels as the agent's selected entity, like the briefing's steps.
 */

export type TriggerPriority = 'interrupt' | 'digest';
export type Lang = 'de' | 'en' | 'es';

export interface TriggerDef {
  id: string;
  /** label in the settings (German = message id; the browser translates) */
  label: string;
  hint: string;
  defaultPriority: TriggerPriority;
  /** route whose area decides who may hear about it (core/permissions.ts, the same guard as the page) */
  area: string;
  /** how long the same record does not fire this trigger again */
  dedupeMs: number;
}

const H = 3600_000;

export const TRIGGERS: TriggerDef[] = [
  { id: 'lead_new', label: 'Neuer Lead oder Kontakt', hint: 'Formular, Import, Chat, API …', defaultPriority: 'interrupt', area: '/api/contacts', dedupeMs: 7 * 24 * H },
  { id: 'message_unanswered', label: 'Nachricht unbeantwortet', hint: 'Eingehende Nachricht wartet länger als die eingestellte Zeit', defaultPriority: 'interrupt', area: '/api/conversations', dedupeMs: 24 * H },
  { id: 'invoice_overdue', label: 'Rechnung überfällig geworden', hint: 'Zahlungsziel überschritten, noch offen', defaultPriority: 'digest', area: '/api/invoices', dedupeMs: 30 * 24 * H },
  { id: 'appointment_soon', label: 'Termin beginnt in 10 Minuten', hint: 'Bestätigte Termine im Kalender', defaultPriority: 'interrupt', area: '/api/appointments', dedupeMs: 2 * H },
  { id: 'review_negative', label: 'Negative Bewertung (höchstens 2 Sterne)', hint: 'Google und andere Bewertungsquellen', defaultPriority: 'interrupt', area: '/api/reviews', dedupeMs: 30 * 24 * H },
  { id: 'deal_won', label: 'Deal gewonnen', hint: 'Status einer Opportunity auf gewonnen', defaultPriority: 'interrupt', area: '/api/opportunities', dedupeMs: 30 * 24 * H },
  { id: 'deal_lost', label: 'Deal verloren', hint: 'Status einer Opportunity auf verloren', defaultPriority: 'digest', area: '/api/opportunities', dedupeMs: 30 * 24 * H },
  { id: 'payment_failed', label: 'Zahlung fehlgeschlagen', hint: 'Stripe-Abo oder Checkout', defaultPriority: 'interrupt', area: '/api/invoices', dedupeMs: 24 * H },
  { id: 'workflow_failed', label: 'Automation fehlgeschlagen', hint: 'Ein Workflow-Lauf endete mit Fehler', defaultPriority: 'digest', area: '/api/workflows', dedupeMs: 6 * H },
];
export const TRIGGER_IDS: string[] = TRIGGERS.map((t) => t.id);
export const triggerById = (id: string) => TRIGGERS.find((t) => t.id === id);

/** At most one spoken interrupt per person and sub-account in this time; more become a silent card (or wait for the digest). */
export const SPEAK_GAP_MS = 3 * 60_000;
/** The browser polls while the tab is visible – seen within this time counts as "the companion is open". */
export const VISIBLE_MS = 45_000;

export interface EffectiveTrigger {
  id: string;
  on: boolean;
  priority: TriggerPriority;
}

/** A person's stored overrides over the trigger defaults. Pure. */
export function effectiveTriggers(events: { on: boolean; triggers: Partial<Record<string, { on?: boolean; priority?: TriggerPriority }>> } | undefined): EffectiveTrigger[] {
  return TRIGGERS.map((t) => {
    const o = events?.triggers?.[t.id] ?? {};
    return { id: t.id, on: events?.on !== false && o.on !== false, priority: o.priority ?? t.defaultPriority };
  });
}

export type Route = 'speak' | 'card' | 'push' | 'digest';

/**
 * Where one event goes for one person. `digest` waits for the next check-in or briefing; an interrupt is spoken when the companion is
 * open (tab visible) and the last spoken interrupt is older than the gap – else a silent card; with the app closed it is a push.
 * Quiet hours turn every interrupt into the digest (no voice, no push at night). Pure.
 */
export function routeEvent(i: { priority: TriggerPriority; quiet: boolean; visible: boolean; lastSpokenAt: number | null; lastPushAt?: number | null; now: number; gapMs?: number }): Route {
  const gap = i.gapMs ?? SPEAK_GAP_MS;
  if (i.priority === 'digest' || i.quiet) return 'digest';
  if (i.visible) return i.lastSpokenAt && i.now - i.lastSpokenAt < gap ? 'card' : 'speak';
  return i.lastPushAt && i.now - i.lastPushAt < gap ? 'digest' : 'push';
}

/** Same record, same trigger → one key (dedupe per entity). Pure. */
export const dedupeKey = (trigger: string, entity: string) => `${trigger}:${entity}`.slice(0, 200);

/** Whether a key was seen within the trigger's dedupe time. `seen` = key → last time (ms). Pure. */
export function isDuplicate(trigger: string, key: string, seen: Map<string, number> | Record<string, number>, now: number): boolean {
  const at = seen instanceof Map ? seen.get(key) : seen[key];
  const def = triggerById(trigger);
  return !!at && now - at < (def?.dedupeMs ?? 24 * H);
}

// --- words ----------------------------------------------------------------------------------------------------------------

export interface NextAction {
  /** the button and what the companion offers */
  label: string;
  /** for the HyperLevel Agent – never third-party text */
  prompt?: string;
  /** or a page */
  url?: string;
  entity?: { type: string; id: string; label: string };
}
export interface TriggerMessage {
  title: string;
  /** spoken: what happened + the offer ("Soll ich …?") */
  say: string;
  action?: NextAction;
}

const clip = (s: unknown, n: number) => {
  const t = String(s ?? '')
    .replace(/[\u0000-\u001f<>{}[\]`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
};
const personOf = (c: any) => clip([c?.first_name, c?.last_name].filter(Boolean).join(' ') || c?.name || c?.company || c?.email || c?.phone || '', 60);
const euro = (cents: number, lang: Lang, cur = 'EUR') => {
  try {
    return new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang === 'es' ? 'es-ES' : 'de-DE', { style: 'currency', currency: cur || 'EUR', maximumFractionDigits: 0 }).format((Number(cents) || 0) / 100);
  } catch {
    return `${Math.round((Number(cents) || 0) / 100)} ${cur}`;
  }
};

/**
 * The words for one event. `data` is the event's payload (or the scan's row, same field names). Returns null when the event does
 * not qualify (e.g. a review with three stars). Pure.
 */
export function triggerMessage(trigger: string, data: Record<string, any>, lang: Lang): TriggerMessage | null {
  const L = (de: string, en: string, es: string) => (lang === 'en' ? en : lang === 'es' ? es : de);
  switch (trigger) {
    case 'lead_new': {
      const c = data.contact ?? {};
      const who = personOf(c) || L('Ein neuer Kontakt', 'A new contact', 'Un contacto nuevo');
      const src = clip(c.source, 40);
      return {
        title: L(`Neuer Lead: ${who}`, `New lead: ${who}`, `Nuevo lead: ${who}`),
        say: L(`Neuer Lead: ${who}${src ? ` über ${src}` : ''}. Soll ich eine kurze Begrüßung entwerfen?`, `New lead: ${who}${src ? ` via ${src}` : ''}. Shall I draft a short welcome?`, `Nuevo lead: ${who}${src ? ` a través de ${src}` : ''}. ¿Redacto un breve mensaje de bienvenida?`),
        action: { label: L('Begrüßung entwerfen', 'Draft a welcome', 'Redactar bienvenida'), prompt: L('Entwirf eine kurze, persönliche Begrüßung für den ausgewählten neuen Kontakt – noch nicht senden, erst zeigen.', 'Draft a short, personal welcome for the selected new contact – do not send it yet, show it first.', 'Redacta una bienvenida breve y personal para el nuevo contacto seleccionado – no la envíes todavía, muéstramela primero.'), entity: { type: 'contact', id: String(data.contactId ?? c.id ?? ''), label: who } },
      };
    }
    case 'message_unanswered': {
      const who = personOf(data.contact ?? data) || L('Ein Kontakt', 'A contact', 'Un contacto');
      const mins = Math.max(1, Math.round(Number(data.minutes) || 0));
      const wait = mins >= 120 ? L(`${Math.floor(mins / 60)} Stunden`, `${Math.floor(mins / 60)} hours`, `${Math.floor(mins / 60)} horas`) : L(`${mins} Minuten`, `${mins} minutes`, `${mins} minutos`);
      return {
        title: L(`${who} wartet seit ${wait}`, `${who} has been waiting ${wait}`, `${who} espera desde hace ${wait}`),
        say: L(`${who} wartet seit ${wait} auf eine Antwort. Soll ich antworten?`, `${who} has been waiting ${wait} for an answer. Shall I reply?`, `${who} lleva ${wait} esperando una respuesta. ¿Respondo?`),
        action: { label: L('Antwort entwerfen', 'Draft a reply', 'Redactar respuesta'), prompt: L('Entwirf eine Antwort auf die letzte Nachricht der ausgewählten Konversation – noch nicht senden, erst zeigen.', 'Draft a reply to the last message of the selected conversation – do not send it yet, show it first.', 'Redacta una respuesta al último mensaje de la conversación seleccionada – no la envíes todavía, muéstramela primero.'), entity: { type: 'conversation', id: String(data.conversationId ?? ''), label: who } },
      };
    }
    case 'invoice_overdue': {
      const i = data.invoice ?? {};
      const who = personOf(data.contact ?? i) || L('dem Kunden', 'the customer', 'el cliente');
      const num = clip(i.number, 30) || L('ohne Nummer', 'without number', 'sin número');
      const open = euro(Number(i.total_cents ?? 0) - Number(i.paid_cents ?? 0) - Number(i.credited_cents ?? 0) - Number(i.deducted_cents ?? 0), lang, i.currency);
      return {
        title: L(`Rechnung ${num} ist überfällig`, `Invoice ${num} is overdue`, `La factura ${num} está vencida`),
        say: L(`Die Rechnung ${num} von ${who} ist jetzt überfällig, ${open} offen. Soll ich eine freundliche Erinnerung vorbereiten?`, `Invoice ${num} from ${who} is now overdue, ${open} open. Shall I prepare a friendly reminder?`, `La factura ${num} de ${who} acaba de vencer, ${open} pendiente. ¿Preparo un recordatorio amable?`),
        action: { label: L('Erinnerung vorbereiten', 'Prepare a reminder', 'Preparar recordatorio'), prompt: L(`Bereite für die ausgewählte überfällige Rechnung ${num} eine freundliche Zahlungserinnerung vor – erst zeigen, nicht senden.`, `Prepare a friendly payment reminder for the selected overdue invoice ${num} – show it first, do not send.`, `Prepara un recordatorio de pago amable para la factura vencida seleccionada ${num} – muéstramelo primero, no lo envíes.`), entity: { type: 'invoice', id: String(i.id ?? data.invoiceId ?? ''), label: num } },
      };
    }
    case 'appointment_soon': {
      const a = data.appointment ?? {};
      const mins = Math.max(0, Math.round(Number(data.minutesToStart) || 0));
      const title = clip(a.title, 60) || L('Termin', 'appointment', 'cita');
      return {
        title: L(`In ${mins} Minuten: ${title}`, `In ${mins} minutes: ${title}`, `En ${mins} minutos: ${title}`),
        say: L(`In ${mins} Minuten beginnt „${title}“. Soll ich dich kurz vorbereiten?`, `“${title}” starts in ${mins} minutes. Shall I brief you?`, `“${title}” empieza en ${mins} minutos. ¿Te preparo brevemente?`),
        action: { label: L('Kurz vorbereiten', 'Brief me', 'Prepárame'), prompt: L('Bereite mich in drei Sätzen auf den ausgewählten Termin vor: wer, worum es geht, worauf ich achten sollte.', 'Brief me in three sentences on the selected appointment: who, what it is about, what to watch out for.', 'Prepárame en tres frases para la cita seleccionada: quién, de qué trata, a qué debo prestar atención.'), entity: { type: 'appointment', id: String(a.id ?? ''), label: title } },
      };
    }
    case 'review_negative': {
      const rating = Number(data.rating);
      if (!Number.isFinite(rating) || rating <= 0 || rating > 2) return null;
      const who = clip(data.author, 40) || L('Jemand', 'Someone', 'Alguien');
      const where = clip(data.platform ?? data.source, 30);
      return {
        title: L(`${rating}-Sterne-Bewertung${where ? ` auf ${where}` : ''}`, `${rating}-star review${where ? ` on ${where}` : ''}`, `Reseña de ${rating} ${rating === 1 ? 'estrella' : 'estrellas'}${where ? ` en ${where}` : ''}`),
        say: L(`${who} hat ${rating === 1 ? 'einen Stern' : 'zwei Sterne'} gegeben${where ? ` auf ${where}` : ''}. Soll ich eine ruhige, freundliche Antwort entwerfen?`, `${who} left ${rating === 1 ? 'one star' : 'two stars'}${where ? ` on ${where}` : ''}. Shall I draft a calm, friendly reply?`, `${who} ha dado ${rating === 1 ? 'una estrella' : 'dos estrellas'}${where ? ` en ${where}` : ''}. ¿Redacto una respuesta tranquila y amable?`),
        action: { label: L('Antwort entwerfen', 'Draft a reply', 'Redactar respuesta'), prompt: L('Entwirf eine ruhige, freundliche Antwort auf die ausgewählte negative Bewertung – noch nicht veröffentlichen, erst zeigen.', 'Draft a calm, friendly reply to the selected negative review – do not publish it yet, show it first.', 'Redacta una respuesta tranquila y amable a la reseña negativa seleccionada – no la publiques todavía, muéstramela primero.'), entity: { type: 'review', id: String(data.reviewId ?? ''), label: who } },
      };
    }
    case 'deal_won':
    case 'deal_lost': {
      const o = data.opportunity ?? {};
      const status = String(data.status ?? o.status ?? '');
      if ((trigger === 'deal_won') !== (status === 'won') || (trigger === 'deal_lost' && status !== 'lost')) return null;
      const name = clip(o.name, 60) || L('Ein Deal', 'A deal', 'Una oportunidad');
      const value = euro(Number(o.value ?? 0) * 100, lang, o.currency);
      const entity = { type: 'opportunity', id: String(o.id ?? ''), label: name };
      return trigger === 'deal_won'
        ? {
            title: L(`Gewonnen: ${name}`, `Won: ${name}`, `Ganada: ${name}`),
            say: L(`Glückwunsch – „${name}“ ist gewonnen, ${value}. Soll ich die Rechnung vorbereiten?`, `Congratulations – “${name}” is won, ${value}. Shall I prepare the invoice?`, `Enhorabuena – “${name}” está ganada, ${value}. ¿Preparo la factura?`),
            action: { label: L('Rechnung vorbereiten', 'Prepare the invoice', 'Preparar la factura'), prompt: L('Bereite für den ausgewählten gewonnenen Deal einen Rechnungsentwurf vor – nicht versenden, erst zeigen.', 'Prepare a draft invoice for the selected won deal – do not send it, show it first.', 'Prepara un borrador de factura para la oportunidad ganada seleccionada – no la envíes, muéstramela primero.'), entity },
          }
        : {
            title: L(`Verloren: ${name}`, `Lost: ${name}`, `Perdida: ${name}`),
            say: L(`„${name}“ ist leider verloren, ${value}. Soll ich eine kurze Nachbetrachtung mit dem nächsten Schritt vorschlagen?`, `“${name}” was lost, ${value}. Shall I suggest a short review with a next step?`, `“${name}” se ha perdido, ${value}. ¿Te propongo un breve análisis con un siguiente paso?`),
            action: { label: L('Nachbetrachtung', 'Review', 'Análisis'), prompt: L('Fasse den ausgewählten verlorenen Deal zusammen und schlag einen sinnvollen nächsten Schritt vor (z. B. Wiedervorlage in drei Monaten) – nichts ändern.', 'Summarise the selected lost deal and suggest a sensible next step (e.g. a follow-up in three months) – change nothing.', 'Resume la oportunidad perdida seleccionada y sugiere un siguiente paso sensato (p. ej. un seguimiento dentro de tres meses) – no cambies nada.'), entity },
          };
    }
    case 'payment_failed': {
      const amount = euro(Number(data.amount_cents ?? 0), lang, data.currency);
      const who = personOf(data.contact ?? {}) || L('eines Kunden', 'from a customer', 'un cliente');
      return {
        title: L(`Zahlung fehlgeschlagen: ${amount}`, `Payment failed: ${amount}`, `Pago fallido: ${amount}`),
        say: L(`Eine Zahlung über ${amount} von ${who} ist fehlgeschlagen. Soll ich eine freundliche Nachricht mit neuem Zahlungslink vorbereiten?`, `A payment of ${amount} from ${who} failed. Shall I prepare a friendly message with a new payment link?`, `Ha fallado un pago de ${amount} de ${who}. ¿Preparo un mensaje amable con un nuevo enlace de pago?`),
        action: data.contactId ? { label: L('Nachricht vorbereiten', 'Prepare a message', 'Preparar mensaje'), prompt: L('Die letzte Zahlung des ausgewählten Kontakts ist fehlgeschlagen. Entwirf eine freundliche Nachricht mit der Bitte, die Zahlung zu wiederholen – noch nicht senden.', 'The last payment of the selected contact failed. Draft a friendly message asking to retry the payment – do not send it yet.', 'El último pago del contacto seleccionado ha fallado. Redacta un mensaje amable pidiéndole que repita el pago – no lo envíes todavía.'), entity: { type: 'contact', id: String(data.contactId), label: who } } : { label: L('Mahnwesen öffnen', 'Open dunning', 'Abrir gestión de cobros'), url: 'dunning' },
      };
    }
    case 'workflow_failed': {
      const n = Math.max(1, Number(data.count) || 1);
      const name = clip(data.name, 60) || L('eine Automation', 'an automation', 'una automatización');
      return {
        title: L(`Automation „${name}“ fehlgeschlagen`, `Automation “${name}” failed`, `La automatización “${name}” ha fallado`),
        say: L(`Die Automation „${name}“ ist ${n === 1 ? 'einmal' : `${n}-mal`} fehlgeschlagen. Soll ich sie öffnen?`, `The automation “${name}” failed ${n === 1 ? 'once' : `${n} times`}. Shall I open it?`, `La automatización “${name}” ha fallado ${n === 1 ? 'una vez' : `${n} veces`}. ¿La abro?`),
        action: { label: L('Automation öffnen', 'Open the automation', 'Abrir la automatización'), url: `workflows/${clip(data.workflowId, 64)}` },
      };
    }
  }
  return null;
}

/** The digest line a check-in adds for collected events ("Seit dem letzten Check-in: …"). Pure. */
export function digestSay(titles: string[], lang: Lang): string {
  if (!titles.length) return '';
  const top = titles.slice(0, 3).join(lang === 'en' ? '; ' : '; ');
  const more = titles.length > 3 ? (lang === 'en' ? ` and ${titles.length - 3} more` : lang === 'es' ? ` y ${titles.length - 3} más` : ` und ${titles.length - 3} weitere`) : '';
  return lang === 'en' ? `Since the last check-in: ${top}${more}.` : lang === 'es' ? `Desde el último check-in: ${top}${more}.` : `Seit dem letzten Check-in: ${top}${more}.`;
}
