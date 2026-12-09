import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { CANVAS_TEMPLATE_TEXTS } from '../server/i18n/data/templates-canvas';
import en from '../web/src/i18n/en/canvas';
import es from '../web/src/i18n/es/canvas';

describe('canvas templates in English and Spanish', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  let german: any[];
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
    german = (await t.api.get('/api/canvas/templates')).data;
  });
  afterAll(() => t.close());

  it('has every name, description and category, worded like the web app’s canvas catalogs', () => {
    const all = [...new Set(german.flatMap((x) => [x.name, x.description, x.category]))];
    expect(all.length).toBeGreaterThan(20);
    for (const s of all) {
      expect(CANVAS_TEMPLATE_TEXTS.en[s], s).toBe((en as Record<string, unknown>)[s]);
      expect(CANVAS_TEMPLATE_TEXTS.es[s], s).toBe((es as Record<string, unknown>)[s]);
    }
  });

  it('lists the templates in the language of the web app and German to everyone else', async () => {
    const enList = (await t.api.get('/api/canvas/templates', { 'x-pghl-lang': 'en' })).data;
    const esList = (await t.api.get('/api/canvas/templates', { 'x-pghl-lang': 'es' })).data;
    expect((await t.api.get('/api/canvas/templates', { 'x-pghl-lang': 'de' })).data).toEqual(german);
    expect(german.find((x) => x.key === 'swot')).toMatchObject({ name: 'SWOT-Analyse', category: 'Strategie' });
    expect(enList.find((x: any) => x.key === 'swot')).toMatchObject({ name: 'SWOT analysis', category: 'Strategy' });
    expect(esList.find((x: any) => x.key === 'swot')).toMatchObject({ name: 'Análisis DAFO', category: 'Estrategia' });
    expect(enList.map((x: any) => x.key)).toEqual(german.map((x) => x.key));
    expect(esList.map((x: any) => x.key)).toEqual(german.map((x) => x.key));
  });
});
