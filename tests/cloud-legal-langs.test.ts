import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { parseTranslation } from '../server/services/cloud-legal.js';
import { LANDING_LANGS, langFromHeader } from '../server/services/landing/langs.js';
import { startTestApp } from './helpers.js';

const text = (v: number, title = 'Politique') => `> Le texte allemand fait foi.\n\n# ${title}\nVersion ${v} · 24.10.2026\n\n## 1. Responsable\n\n**{{operator.name}}** est responsable de ce site.\n`;

describe('legal translations: reading', () => {
  it('needs the note, the title, the version line and the text', () => {
    expect(parseTranslation(text(2), 2)).toMatchObject({ note: 'Le texte allemand fait foi.', title: 'Politique', meta: 'Version 2 · 24.10.2026' });
    expect(parseTranslation(text(2).replace(/\n/g, '\r\n'), 2)?.body).toMatch(/^## 1\. Responsable\n/);
    expect(parseTranslation(text(2), 3)).toBeUndefined();
    expect(parseTranslation(text(12), 2)).toBeUndefined();
    // the date is no version: "24" stands in it
    expect(parseTranslation(text(2), 24)).toBeUndefined();
    expect(parseTranslation(text(2).slice(text(2).indexOf('#')), 2)).toBeUndefined();
    expect(parseTranslation('', 2)).toBeUndefined();
  });

  it('finds the visitor’s language in the header', () => {
    const cases: [string | undefined, string | undefined][] = [
      ['fr-FR,fr;q=0.9,en;q=0.8', 'fr'], ['en;q=0.5, ar;q=0.9', 'ar'], ['xx, tr;q=0.4', 'tr'], ['zh-TW', 'zh-Hant'], ['zh-Hant-HK', 'zh-Hant'], ['zh-CN,zh;q=0.9', 'zh'],
      ['nn-NO', 'nb'], ['iw', 'he'], ['fr;q=0, it', 'it'], ['*', undefined], ['', undefined], [undefined, undefined], ['constructor', undefined],
    ];
    for (const [header, want] of cases) expect(langFromHeader(header), String(header)).toBe(want);
  });
});

describe('legal translations: page', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  const page = async (path: string, accept = '') => {
    const r = await fetch(`${t.base}/cloud/legal/${path}`, { headers: { 'accept-language': accept } });
    return { status: r.status, headers: r.headers, text: await r.text() };
  };
  const save = (doc: string, version: number, texts: Record<string, string>) => t.api.put(`/api/cloud/console/legal/${doc}/translations`, { version, texts });
  beforeAll(async () => {
    t = await startTestApp({ cloudMode: true });
    await t.setup();
  });
  afterAll(() => t.close());

  it('without a translation: the German text, and one line in the visitor’s language', async () => {
    const r = await page('datenschutz', 'fr-FR');
    expect(r.text).toContain('La version allemande fait foi.');
    expect(r.text).toContain('<main id="inhalt" class="legal" lang="de" dir="ltr">');
    expect(r.text).not.toContain('<details');
    expect(r.headers.get('content-language')).toBe('de');
    expect(r.headers.get('vary')).toContain('Accept-Language');
    expect((await page('datenschutz')).text).not.toContain('<b>');
  });

  it('with translations: language, note, reading direction and a menu of names', async () => {
    const put = await save('datenschutz', 1, { fr: text(1), ar: text(1, 'سياسة <b>الخصوصية'), he: text(1, 'פרטיות'), fa: text(1, 'حریم خصوصی') });
    expect(put.data).toMatchObject({ doc: 'datenschutz', version: 1 });
    expect([...put.data.languages].sort()).toEqual(['ar', 'fa', 'fr', 'he']);
    const fr = await page('datenschutz', 'fr-FR,en;q=0.5');
    expect(fr.text).toContain('<main id="inhalt" class="legal" lang="fr" dir="ltr">');
    expect(fr.text).toContain('Le texte allemand fait foi.');
    expect(fr.text).toContain('href="/cloud/legal/datenschutz?lang=de"');
    expect(fr.text).toContain('<summary lang="fr" dir="ltr">Français</summary><ul><li><a href="/cloud/legal/datenschutz?lang=fr"');
    expect(fr.text).toContain('href="/cloud/legal/impressum?lang=fr"');
    expect(fr.text).not.toMatch(/<script|[\u{1F1E6}-\u{1F1FF}]/u);
    expect(fr.headers.get('content-language')).toBe('fr');
    for (const l of ['ar', 'he', 'fa']) expect((await page(`datenschutz?lang=${l}`)).text, l).toContain(`<main id="inhalt" class="legal" lang="${l}" dir="rtl">`);
    expect((await page('datenschutz?lang=ar')).text).toContain('سياسة &lt;b&gt;');
    // the address wins over the browser, German stays reachable and has no note
    const de = await page('datenschutz?lang=de', 'fr');
    expect(de.text).toContain('lang="de" dir="ltr"');
    expect(de.text).not.toContain('<b>');
    // the other documents have no translation: German with the line
    expect((await page('agb', 'fr')).text).toContain('La version allemande fait foi.');
  });

  it('refuses a wrong version, language or form, and saves nothing of such a request', async () => {
    expect((await save('impressum', 2, { fr: text(2) })).status).toBe(409);
    for (const texts of [{ de: text(1) }, { xx: text(1) }, { fr: 'kurz' }, { fr: text(1), it: text(2) }, {}]) expect((await save('impressum', 1, texts)).status, JSON.stringify(texts).slice(0, 40)).toBe(400);
    expect((await save('nichts', 1, { fr: text(1) })).status).toBe(404);
    expect((await fetch(`${t.base}/api/cloud/console/legal/impressum/translations`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ version: 1, texts: { fr: text(1) } }) })).status).toBe(401);
    expect((await page('impressum?lang=fr')).text).not.toContain('<details');
  });

  it('a new German version drops the old translations; an empty text removes one language', async () => {
    expect([...(await save('datenschutz', 1, { fa: '' })).data.languages].sort()).toEqual(['ar', 'fr', 'he']);
    await t.api.put('/api/cloud/console/legal/datenschutz', { body: '## 1. Verantwortlicher\n\nEin neuer deutscher Text.' });
    const r = await page('datenschutz', 'fr');
    expect(r.text).toContain('Ein neuer deutscher Text.');
    expect(r.text).toContain('La version allemande fait foi.');
    expect(r.text).not.toContain('Le texte allemand fait foi.');
    expect((await save('datenschutz', 2, { fr: text(2) })).data.languages).toEqual(['fr']);
    expect((await page('datenschutz', 'fr')).text).toContain('Politique');
  });

  // Only on the operator's own machine: the prepared files fit this page.
  const dir = process.env.PGHL_LEGAL_TEXTS ?? '';
  it.skipIf(!existsSync(dir))('takes all prepared translations', () => {
    for (const [doc, v] of [['impressum', 3], ['datenschutz', 2]] as const) for (const l of LANDING_LANGS.filter((x) => x !== 'de')) expect(parseTranslation(readFileSync(`${dir}/${doc}.${l}.md`, 'utf8'), v), `${doc}.${l}`).toBeDefined();
  });
});
