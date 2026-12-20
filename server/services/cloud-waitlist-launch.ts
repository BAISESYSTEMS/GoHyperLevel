import { escapeHtml as h } from '../core/template.js';
import { WL_TEXT, type WlLang, type WlPlan } from './cloud-waitlist.js';

/**
 * The one launch notice to the built-in waitlist (docs/cloud.md#launch-notice): when the cloud opens, every entry gets a single mail in
 * the language it signed up in – the cloud is open, a button to /start with the plan it chose, a link that deletes the entry. Sent from the
 * console (modules/cloud-waitlist.ts), at most once per entry; the entries were collected without Double-Opt-in, so nothing else follows.
 */

export interface LaunchVars {
  brand: string;
  name?: string;
  plan?: WlPlan | '';
  /** When the entry was made (ISO). */
  since: string;
  /** /start with plan and language. */
  link: string;
  /** The page that deletes the entry. */
  remove: string;
  trialDays: number;
  card: boolean;
  b2b: boolean;
  support?: string;
}

interface LaunchText {
  subject: (brand: string) => string;
  hello: (name: string) => string;
  intro: (brand: string, date: string) => string;
  plan: (plan: string) => string;
  trial: (days: number, card: boolean) => string;
  b2b: string;
  button: string;
  once: string;
  remove: string;
  fallback: string;
  questions: string;
  regards: string;
  locale: string;
}

const T: Record<WlLang, LaunchText> = {
  de: {
    subject: (b) => `Die ${b} Cloud ist offen`,
    hello: (n) => (n ? `Hallo ${n},` : 'Hallo,'),
    intro: (b, d) =>
      `du hast dich am ${d} auf die Warteliste für die ${b} Cloud eingetragen. Jetzt ist sie offen: CRM, Postfach, Funnels, Automationen und KI-Agenten in einer Anwendung, gehostet in Frankfurt – ohne eigenen Server.`,
    plan: (p) => `Du hattest dich für ${p} interessiert; den Tarif wählst du beim Anlegen des Kontos und kannst ihn später wechseln.`,
    trial: (d, card) => (d > 0 ? `Du kannst ${d} Tage kostenlos testen${card ? ' – abgebucht wird erst nach der Testphase' : ''}. Jederzeit kündbar.` : 'Jederzeit kündbar.'),
    b2b: 'Die Cloud richtet sich an Unternehmen und Selbstständige.',
    button: 'Konto anlegen',
    once: 'Diese Nachricht bekommst du genau einmal, weil du dich auf die Warteliste eingetragen hast. Weitere Werbung schicken wir dir nicht.',
    remove: 'Eintrag von der Warteliste löschen',
    fallback: 'Falls der Knopf nicht geht:',
    questions: 'Fragen?',
    regards: 'Viele Grüße',
    locale: 'de-DE',
  },
  en: {
    subject: (b) => `${b} Cloud is open`,
    hello: (n) => (n ? `Hi ${n},` : 'Hi,'),
    intro: (b, d) =>
      `on ${d} you joined the waitlist for ${b} Cloud. It is open now: CRM, inbox, funnels, automations and AI agents in one app, hosted in Frankfurt (Germany) – no server of your own needed.`,
    plan: (p) => `You were interested in ${p}; you pick the plan when you create your account and can switch later.`,
    trial: (d, card) => (d > 0 ? `You can try it free for ${d} days${card ? ' – you are only charged after the trial' : ''}. Cancel any time.` : 'Cancel any time.'),
    b2b: 'The cloud is for businesses and freelancers.',
    button: 'Create your account',
    once: 'You get this message once, because you joined the waitlist. We will not send you any other marketing.',
    remove: 'Remove me from the waitlist',
    fallback: 'If the button does not work:',
    questions: 'Questions?',
    regards: 'Best regards',
    locale: 'en-GB',
  },
  es: {
    subject: (b) => `${b} Cloud ya está abierta`,
    hello: (n) => (n ? `Hola ${n}:` : 'Hola:'),
    intro: (b, d) =>
      `el ${d} te apuntaste a la lista de espera de ${b} Cloud. Ya está abierta: CRM, bandeja de entrada, embudos, automatizaciones y agentes de IA en una sola aplicación, alojada en Fráncfort (Alemania), sin servidor propio.`,
    plan: (p) => `Te interesaba ${p}; eliges el plan al crear tu cuenta y puedes cambiarlo después.`,
    trial: (d, card) => (d > 0 ? `Puedes probarla gratis ${d} días${card ? ': solo se cobra al terminar la prueba' : ''}. Cancela cuando quieras.` : 'Cancela cuando quieras.'),
    b2b: 'La nube está pensada para empresas y autónomos.',
    button: 'Crear tu cuenta',
    once: 'Recibes este mensaje una sola vez porque te apuntaste a la lista de espera. No te enviaremos más publicidad.',
    remove: 'Borrarme de la lista de espera',
    fallback: 'Si el botón no funciona:',
    questions: '¿Preguntas?',
    regards: 'Saludos',
    locale: 'es-ES',
  },
};

const day = (iso: string, locale: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });
};

/** Subject, plain text and HTML of the launch notice in one language. */
export function launchMail(lang: WlLang, v: LaunchVars): { subject: string; text: string; html: string } {
  const t = T[lang] ?? T.de;
  const planName = v.plan ? WL_TEXT[lang].plans[v.plan] : '';
  const lines = [t.hello(v.name ?? ''), t.intro(v.brand, day(v.since, t.locale)), planName ? t.plan(planName) : '', t.trial(v.trialDays, v.card), v.b2b ? t.b2b : ''].filter(Boolean);
  const support = v.support ? `${t.questions} ${v.support}` : '';
  const text = [...lines, `${t.button}: ${v.link}`, t.once, `${t.remove}: ${v.remove}`, support, `${t.regards}\n${v.brand}`].filter(Boolean).join('\n\n');
  const p = (s: string, style = '') => `<p style="margin:0 0 14px${style}">${h(s)}</p>`;
  const html = `<!doctype html><html lang="${lang}"><body style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#1f2937;max-width:560px;margin:0 auto;padding:24px">${lines.map((l) => p(l)).join('')}<p style="margin:22px 0"><a href="${h(v.link)}" style="background:#2563eb;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:9px;font-weight:600;display:inline-block">${h(t.button)}</a></p>${p(`${t.fallback} ${v.link}`, ';color:#6b7280;font-size:13px')}<p style="margin:22px 0 0;color:#6b7280;font-size:13px">${h(t.once)}<br><a href="${h(v.remove)}" style="color:#6b7280">${h(t.remove)}</a>${support ? `<br>${h(support)}` : ''}</p><p style="margin:18px 0 0">${h(t.regards)}<br>${h(v.brand)}</p></body></html>`;
  return { subject: t.subject(v.brand), text, html };
}

/** The page behind the delete link (asks first – mail scanners open links, only the button deletes). */
export const REMOVE_TEXT: Record<WlLang, { title: string; ask: string; button: string; done: string; gone: string }> = {
  de: { title: 'Von der Warteliste austragen', ask: 'Soll dein Eintrag ({email}) von der Warteliste gelöscht werden?', button: 'Eintrag löschen', done: 'Erledigt – dein Eintrag ist gelöscht.', gone: 'Diesen Eintrag gibt es nicht (mehr).' },
  en: { title: 'Leave the waitlist', ask: 'Delete your entry ({email}) from the waitlist?', button: 'Delete my entry', done: 'Done – your entry is deleted.', gone: 'This entry does not exist (any more).' },
  es: { title: 'Salir de la lista de espera', ask: '¿Borrar tu entrada ({email}) de la lista de espera?', button: 'Borrar mi entrada', done: 'Hecho: tu entrada se ha borrado.', gone: 'Esta entrada ya no existe.' },
};
