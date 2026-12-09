import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { SITE_TEMPLATE_TEXTS } from '../server/i18n/data/templates-sites';

const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };

/** Everything the gallery shows of the German answer: categories, names, descriptions, search tags, page names. */
function shown(list: any): string[] {
  const out = new Set<string>(list.categories);
  for (const x of list.templates) {
    out.add(x.name);
    out.add(x.description);
    out.add(x.category);
    x.tags.forEach((s: string) => out.add(s));
    x.pages.forEach((p: any) => out.add(p.name));
  }
  return [...out];
}

describe('website and funnel template gallery in English and Spanish', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  let german: any;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
    german = (await t.api.get('/api/site-templates')).data;
  });
  afterAll(() => t.close());

  it('has an English and a Spanish text for everything the gallery shows', () => {
    const all = shown(german);
    expect(all.length).toBeGreaterThan(100);
    expect(all.filter((s) => !(s in SITE_TEMPLATE_TEXTS.en))).toEqual([]);
    expect(all.filter((s) => !(s in SITE_TEMPLATE_TEXTS.es))).toEqual([]);
  });

  it('sends the gallery in the language of the web app and German to everyone else', async () => {
    const en = (await t.api.get('/api/site-templates', EN)).data;
    const es = (await t.api.get('/api/site-templates', ES)).data;
    const de = (await t.api.get('/api/site-templates', { 'x-pghl-lang': 'de' })).data;
    expect(de).toEqual(german);
    expect(german.templates.find((x: any) => x.id === 'coach')).toMatchObject({ name: 'Coach & Beratung', category: 'Dienstleistung' });
    expect(en.templates.find((x: any) => x.id === 'coach')).toMatchObject({ name: 'Coach & consulting', category: 'Services' });
    expect(es.templates.find((x: any) => x.id === 'coach')).toMatchObject({ name: 'Coach y consultoría', category: 'Servicios' });
    expect(en.categories).toContain('Lead funnel');
    expect(es.templates.find((x: any) => x.id === 'webinar').pages.map((p: any) => p.name)).toEqual(['Registro', 'Confirmación', 'Repetición y oferta', 'Aviso legal', 'Privacidad', 'Desistimiento']);
    for (const lang of [en, es]) {
      // ids, kinds, page paths and legal kinds stay as they are; only the shown texts change
      expect(lang.templates.map((x: any) => [x.id, x.kind, x.needs, x.legal, x.collections, x.pages.map((p: any) => p.slug)])).toEqual(
        german.templates.map((x: any) => [x.id, x.kind, x.needs, x.legal, x.collections, x.pages.map((p: any) => p.slug)]),
      );
      // the category chips filter the cards: both translated the same way
      for (const x of lang.templates) expect(lang.categories).toContain(x.category);
    }
    const one = (await t.api.get('/api/site-templates/restaurant', EN)).data;
    expect(one).toMatchObject({ id: 'restaurant', name: 'Restaurant & café', category: 'Trades & local' });
  });

  it('translates the notes after building a site but keeps the site itself German', async () => {
    const other = (await t.api.post('/api/locations', { name: 'Leere Firma' })).data.id;
    const r = await t.api.post('/api/site-templates/kurs-verkauf/apply', {}, { ...EN, 'x-location-id': other });
    expect(r.status).toBe(200);
    expect(r.data.notes).toContain('In the “Product” block, choose the product sold here (Invoices → Products; connect Stripe so the buy button appears).');
    expect(r.data.pages.map((p: any) => p.name)).toContain('Verkaufsseite');
    const coach = await t.api.post('/api/site-templates/coach/apply', { name: 'Ohne Kalender' }, { ...ES, 'x-location-id': other });
    expect(coach.data.notes).toContain('Aún no tienes ningún calendario: crea uno en “Calendarios” y elígelo en el bloque “Calendario”.');
    expect(coach.data.name).toBe('Ohne Kalender');
    const de = await t.api.post('/api/site-templates/coach/apply', { name: 'Ohne Kalender 2' }, { 'x-location-id': other });
    expect(de.data.notes).toContain('Du hast noch keinen Kalender: lege unter „Kalender“ einen an und wähle ihn im Block „Kalender“.');
  });
});
