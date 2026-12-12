import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { EMAIL_TEMPLATE_TEXTS } from '../server/i18n/data/templates-email';

const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };

describe('e-mail template gallery in English and Spanish', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  let german: any;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
    german = (await t.api.get('/api/email-gallery')).data;
  });
  afterAll(() => t.close());

  it('has an English and a Spanish text for every chip, name and description', () => {
    const all = [...new Set([...german.categories.flatMap((c: any) => [c.label, c.description]), ...german.templates.flatMap((x: any) => [x.name, x.description, x.category_label])])];
    expect(all.length).toBeGreaterThan(100);
    expect(all.filter((s) => !(s in EMAIL_TEMPLATE_TEXTS.en))).toEqual([]);
    expect(all.filter((s) => !(s in EMAIL_TEMPLATE_TEXTS.es))).toEqual([]);
  });

  it('sends the gallery in the language of the web app and German to everyone else', async () => {
    const en = (await t.api.get('/api/email-gallery', EN)).data;
    const es = (await t.api.get('/api/email-gallery', ES)).data;
    expect((await t.api.get('/api/email-gallery', { 'x-pghl-lang': 'de' })).data).toEqual(german);
    const key = (r: any) => r.templates.find((x: any) => x.key === 'angebot-rabatt');
    expect(key(german)).toMatchObject({ name: 'Rabattaktion', category_label: 'Angebot & Rabatt' });
    expect(key(en)).toMatchObject({ name: 'Discount promotion', category: 'angebot', category_label: 'Offers & discounts' });
    expect(key(es)).toMatchObject({ name: 'Promoción de descuento', category: 'angebot', category_label: 'Ofertas y descuentos' });
    for (const lang of [en, es]) {
      // keys, category keys, counts, subjects and preheaders stay as they are
      expect(lang.categories.map((c: any) => [c.key, c.count])).toEqual(german.categories.map((c: any) => [c.key, c.count]));
      expect(lang.templates.map((x: any) => [x.key, x.category, x.subject, x.preheader, x.formal, x.service])).toEqual(german.templates.map((x: any) => [x.key, x.category, x.subject, x.preheader, x.formal, x.service]));
    }
    expect(en.categories.find((c: any) => c.key === 'ecommerce')).toMatchObject({ label: 'E-commerce', description: 'Order, cart, shipping, repeat purchase' });
  });

  it('finds templates by their translated name and keeps the German search', async () => {
    const en = (await t.api.get(`/api/email-gallery?q=${encodeURIComponent('gift voucher')}`, EN)).data;
    expect(en.templates.map((x: any) => x.key)).toContain('angebot-gutschein');
    const es = (await t.api.get(`/api/email-gallery?q=${encodeURIComponent('carrito')}&category=ecommerce`, ES)).data;
    expect(es.templates.map((x: any) => x.key)).toEqual(expect.arrayContaining(['shop-warenkorb-1', 'shop-warenkorb-2', 'shop-warenkorb-3']));
    const de = (await t.api.get(`/api/email-gallery?q=${encodeURIComponent('gift voucher')}`)).data;
    expect(de.templates).toEqual([]);
    const germanWord = (await t.api.get(`/api/email-gallery?q=Gutschein`, EN)).data;
    expect(germanWord.templates.map((x: any) => x.key)).toContain('angebot-gutschein');
  });

  it('shows the preview texts translated but keeps the name German, as a new campaign is named after it', async () => {
    const de = (await t.api.get('/api/email-gallery/rechnung-neu')).data;
    const en = (await t.api.get('/api/email-gallery/rechnung-neu', EN)).data;
    expect(en.name).toBe('Ihre Rechnung');
    expect(en.category_label).toBe('Invoices & payments');
    expect(en.description).toBe('Matter-of-fact invoice email with a button to view it online (formal “Sie”)');
    expect(en.subject).toBe(de.subject);
    expect(en.html).toBe(de.html);
    expect(Object.keys(en)).toEqual(Object.keys(de));
    // copying a template keeps the German default name
    const made = (await t.api.post('/api/email-gallery/rechnung-neu/use', { target: 'template' }, EN)).data;
    expect(made.template.name).toBe('Ihre Rechnung (Rechnung & Zahlung)');
  });
});
