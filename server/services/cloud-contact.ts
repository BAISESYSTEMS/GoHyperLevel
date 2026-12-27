import { escapeHtml as h } from '../core/template.js';

/**
 * The contact form of the hosted service (modules/cloud-contact.ts, docs/cloud.md#contact-form): its two languages, the checks and
 * the form itself. German for German readers, English for everyone else. Pure.
 */

export type ContactLang = 'de' | 'en';
export type ContactError = 'email' | 'message' | 'stale' | 'rate' | 'mail';
export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export const CONTACT_MIN = 10;
export const CONTACT_MAX = 5000;

export const CONTACT_TEXT = {
  de: {
    title: 'Kontakt',
    lead: 'Schreib uns. Die Antwort kommt per E-Mail.',
    name: 'Name (freiwillig)',
    email: 'E-Mail-Adresse',
    message: 'Nachricht',
    send: 'Nachricht senden',
    privacy: 'Wir nutzen deine Angaben nur, um dir zu antworten.',
    privacyLink: 'Datenschutzerklärung',
    direct: 'Oder schreib direkt an',
    okTitle: 'Nachricht gesendet',
    ok: 'Danke! Wir antworten dir per E-Mail.',
    errors: {
      email: 'Bitte gib eine gültige E-Mail-Adresse an, damit wir antworten können.',
      message: 'Bitte schreib mindestens 10 Zeichen.',
      stale: 'Die Seite war zu lange offen oder wurde zu schnell abgeschickt. Deine Angaben stehen noch da, bitte sende sie noch einmal.',
      rate: 'Es kamen gerade zu viele Nachrichten. Bitte versuch es in einer Stunde noch einmal oder schreib uns eine E-Mail.',
      mail: 'Deine Nachricht konnte nicht gesendet werden und ist nicht bei uns angekommen. Bitte schreib uns direkt eine E-Mail.',
    },
  },
  en: {
    title: 'Contact',
    lead: 'Write to us. We reply by e-mail.',
    name: 'Name (optional)',
    email: 'E-mail address',
    message: 'Message',
    send: 'Send message',
    privacy: 'We use your details only to answer you.',
    privacyLink: 'Privacy policy',
    direct: 'Or write directly to',
    okTitle: 'Message sent',
    ok: 'Thank you! We will reply by e-mail.',
    errors: {
      email: 'Please enter a valid e-mail address so that we can reply.',
      message: 'Please write at least 10 characters.',
      stale: 'The page was open for too long or was sent too quickly. Your entries are still here, please send them again.',
      rate: 'Too many messages just arrived. Please try again in an hour or send us an e-mail.',
      mail: 'Your message could not be sent and has not reached us. Please send us an e-mail directly.',
    },
  },
} satisfies Record<ContactLang, { errors: Record<ContactError, string>; [k: string]: unknown }>;

export const CONTACT_STATUS: Record<ContactError, number> = { email: 400, message: 400, stale: 400, rate: 429, mail: 502 };

const EMAIL = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/;

/** Checks a message. The values come back cleaned either way, so the form can show them again. */
export function cleanContact(b: Record<string, unknown>): { values: ContactInput; error?: ContactError } {
  const values: ContactInput = {
    name: String(b.name ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, 120),
    email: String(b.email ?? '').trim().slice(0, 255),
    // Line breaks stay; other control characters go.
    message: String(b.message ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, CONTACT_MAX),
  };
  const error = values.email.length > 200 || !EMAIL.test(values.email) ? 'email' : values.message.length < CONTACT_MIN ? 'message' : undefined;
  return { values, error };
}

/** The form (inside the cloud pages' card). It works without scripts. */
export function contactForm(o: { lang: ContactLang; token: string; values?: Partial<ContactInput>; error?: ContactError; email?: string }): string {
  const t = CONTACT_TEXT[o.lang];
  const v = o.values ?? {};
  const q = o.lang === 'de' ? '' : `?lang=${o.lang}`;
  const bad = (f: ContactError) => (o.error === f ? ' aria-invalid="true" aria-describedby="c-err"' : '');
  return `${o.error ? `<div class="alert" role="alert" id="c-err">${h(t.errors[o.error])}</div>` : ''}
<form method="post" action="/cloud/contact${q}">
<label class="f" for="c-name">${h(t.name)}</label><input class="in" id="c-name" name="name" maxlength="120" autocomplete="name" value="${h(v.name ?? '')}">
<label class="f" for="c-mail">${h(t.email)}</label><input class="in" id="c-mail" name="email" type="email" maxlength="200" required autocomplete="email" value="${h(v.email ?? '')}"${bad('email')}>
<label class="f" for="c-msg">${h(t.message)}</label><textarea class="in" id="c-msg" name="message" rows="7" required minlength="${CONTACT_MIN}" maxlength="${CONTACT_MAX}"${bad('message')}>${h(v.message ?? '')}</textarea>
<div class="hp" aria-hidden="true"><label for="c-website">Website</label><input id="c-website" name="website" tabindex="-1" autocomplete="off"></div>
<input type="hidden" name="t" value="${h(o.token)}">
<p style="color:var(--muted);font-size:14px">${h(t.privacy)} <a href="/cloud/legal/datenschutz${q}">${h(t.privacyLink)}</a></p>
<button class="btn wide" type="submit">${h(t.send)}</button>
</form>
${o.email ? `<p style="color:var(--muted);font-size:14px">${h(t.direct)} <a href="mailto:${h(o.email)}">${h(o.email)}</a>.</p>` : ''}`;
}
