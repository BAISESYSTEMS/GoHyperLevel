import type { Module } from '../core/app.js';
import { notFound, type Ctx } from '../core/http.js';
import { trimHits } from '../core/limits.js';
import { escapeHtml as h } from '../core/template.js';
import { CONTACT_STATUS, CONTACT_TEXT, cleanContact, contactForm, type ContactError, type ContactInput, type ContactLang } from '../services/cloud-contact.js';
import { messagePage } from '../services/cloud-pages.js';
import { deliverEmail } from '../services/messaging.js';
import { cloudBrand, cloudContactOn, cloudEnabled, cloudMailReady, cloudSupport, mailSender } from './cloud.js';
import { formToken, formTokenOk, langOf, pageCtx, servePage } from './cloud-pages.js';

/**
 * Contact form of the hosted service (docs/cloud.md#contact-form): GET/POST /cloud/contact, off unless `PGHL_CLOUD_CONTACT=1`.
 * A message goes to the operator's support address by mail, with the visitor as the reply address, and is not stored here. When it
 * cannot be sent the visitor is told so and sees the address instead. No scripts, no cookies.
 */

const PER_IP_HOUR = 5;
const PER_EMAIL_HOUR = 3;
/** For everyone together: the form must not become a way to flood the operator's mailbox. */
const TOTAL_HOUR = 60;

export const cloudContactModule: Module = {
  name: 'cloud-contact',
  register(app) {
    if (!cloudEnabled(app)) return;
    const { router } = app;

    const hits = new Map<string, number[]>();
    const throttled = (key: string, max: number) => {
      const t = Date.now();
      const list = (hits.get(key) ?? []).filter((x) => t - x < 3600_000);
      if (list.length >= max) return true;
      list.push(t);
      hits.set(key, list);
      trimHits(hits, 20_000, 3600_000);
      return false;
    };

    const contactLang = (ctx: Ctx): ContactLang => (langOf(ctx) === 'de' ? 'de' : 'en');
    const page = (lang: ContactLang, o: { values?: Partial<ContactInput>; error?: ContactError } = {}) => {
      const t = CONTACT_TEXT[lang];
      const extra = contactForm({ lang, token: formToken(app), email: cloudSupport(app), ...o });
      return servePage(messagePage(pageCtx(app), { title: t.title, text: t.lead, lang, extra }), o.error ? CONTACT_STATUS[o.error] : 200);
    };
    const done = (lang: ContactLang) => {
      const t = CONTACT_TEXT[lang];
      return servePage(messagePage(pageCtx(app), { title: t.okTitle, text: t.ok, lang }));
    };

    async function deliver(v: ContactInput, lang: ContactLang): Promise<boolean> {
      const sender = mailSender(app);
      if (!sender || !cloudMailReady(app)) return false;
      const from = v.name ? `${v.name} (${v.email})` : v.email;
      const intro = `Nachricht über das Kontaktformular von ${cloudBrand(app)}, Sprache ${lang.toUpperCase()}.`;
      try {
        await (app.services.cloudMailer ?? deliverEmail)(sender, {
          to: cloudSupport(app),
          replyTo: v.email,
          subject: `Kontaktformular: ${v.name || v.email}`,
          text: `${intro}\nVon: ${from}\n\n${v.message}\n`,
          html: `<p>${h(intro)}<br>Von: ${h(from)}</p><p style="white-space:pre-wrap">${h(v.message)}</p>`,
        });
        return true;
      } catch (e) {
        console.error('[cloud-contact] mail', (e as Error).message);
        return false;
      }
    }

    router.get('/cloud/contact', 'public', (ctx) => {
      if (!cloudContactOn(app)) throw notFound();
      return page(contactLang(ctx));
    });

    router.post('/cloud/contact', 'public', async (ctx) => {
      if (!cloudContactOn(app)) throw notFound();
      const lang = contactLang(ctx);
      const b: Record<string, unknown> = ctx.body && typeof ctx.body === 'object' && !Array.isArray(ctx.body) ? ctx.body : {};
      // Bots fill the hidden field: answer like a success, send nothing.
      if (String(b.website ?? '').trim()) return done(lang);
      const { values, error } = cleanContact(b);
      if (error) return page(lang, { values, error });
      if (!formTokenOk(app, String(b.t ?? ''))) return page(lang, { values, error: 'stale' });
      if (throttled(`ip:${ctx.ip}`, PER_IP_HOUR) || throttled(`mail:${values.email.toLowerCase()}`, PER_EMAIL_HOUR) || throttled('all', TOTAL_HOUR)) return page(lang, { values, error: 'rate' });
      return (await deliver(values, lang)) ? done(lang) : page(lang, { values, error: 'mail' });
    });
  },
};
