import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { dataText, type DataDict } from '../server/i18n/data.js';
import { A11Y_TEXTS, SCHEMA_TEXTS, SEO_TEXTS } from '../server/i18n/data/site-checks.js';
import { blockContrast, checkDocument, checkFragment, tokenContrast } from '../server/services/site-a11y.js';
import { checkSeo, siteSeoIssues } from '../server/services/site-seo.js';
import { DEFAULT_TOKENS } from '../server/services/site-style.js';
import { startTestApp } from './helpers.js';
import { filled, germanWords, sourceTexts } from './i18n-german.js';

/**
 * The SEO check and the accessibility check of a website in the web app's language (header x-pghl-lang): what is wrong, how to
 * fix it, what to check by hand. Rule ids, scores and values from the page stay as they are; other clients get German.
 */
vi.setConfig({ hookTimeout: 60_000 });
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
/** What the texts keep on purpose: code, attributes and the German law. */
const KEPT = ['<main>', '<label>', 'alt=""', 'BFSG'];

/** Every text has an English and a Spanish version without German words. */
function translated(texts: string[], dict: DataDict) {
  for (const de of texts) {
    for (const lang of ['en', 'es'] as const) {
      const text = dataText(de, lang, dict);
      if (de !== 'Name' && !(de === 'Autor' && lang === 'es')) expect(text, `${lang}: ${de}`).not.toBe(de);
      expect(germanWords(text, KEPT), `${lang}: ${text}`).toEqual([]);
    }
  }
}

describe('every finding has its English and its Spanish text (a new one needs its two lines)', () => {
  it('SEO check', () => {
    const texts = sourceTexts('server/services/site-seo.ts', { calls: ['add'], props: ['message', 'hint'] });
    expect(texts.length).toBeGreaterThan(45);
    translated(texts.map((x) => filled(x)), SEO_TEXTS);
  });

  it('accessibility check, contrast pairs and what the module adds', () => {
    const texts = [...sourceTexts('server/services/site-a11y.ts', { calls: ['add'], props: ['message', 'hint', 'excerpt'] }), ...sourceTexts('server/modules/site-a11y.ts', { props: ['message', 'hint'] })];
    const pairs = sourceTexts('server/services/site-a11y.ts', { calls: ['pair'] });
    expect([texts.length > 65, pairs.length]).toEqual([true, 6]);
    const open = texts.filter((x) => !x.startsWith('{v0}: Kontrast ')).map((x) => (x === '{v0} auf {v1}' ? '#777777 auf #ffffff' : filled(x)));
    translated([...open, ...pairs.map((x) => `${x}: Kontrast 3,21 : 1 (nötig: 4.5 : 1).`)], A11Y_TEXTS);
  });

  it('form for structured data', () => {
    const labels = sourceTexts('server/services/site-seo.ts', { props: ['label'] });
    expect(labels.length).toBeGreaterThan(30);
    translated(labels, SCHEMA_TEXTS);
  });
});

describe('the checks themselves', () => {
  it('a page with many mistakes: no German word is left, names from the page stay', () => {
    const html = '<html><head></head><body><header></header><h1></h1><h3>Über uns</h3><img src="a.png"><img src="b.png" alt="Bild"><a href="#">mehr</a><a>x</a><a href="/x"></a><button></button><input name="mail" type="email"><input placeholder="Ort"><iframe src="https://www.youtube.com/embed/1"></iframe><video autoplay></video><table><tr><td>1</td></tr></table><b id="a"></b><i id="a"></i><marquee tabindex="3">x</marquee></body></html>';
    const issues = [...checkDocument(html), ...checkFragment({ html: `${html}<style>a{outline:none}</style>` })];
    expect(issues.length).toBeGreaterThan(18);
    translated(issues.flatMap((i) => [i.message, i.hint]), A11Y_TEXTS);
    expect(dataText(issues.find((i) => i.rule === 'link_generic')!.message, 'en', A11Y_TEXTS)).toBe('The link text “mehr” alone does not say where it leads.');
  });

  it('contrast: whole sentences, the number in the language’s own format', () => {
    const grey = { ...DEFAULT_TOKENS, colors: { ...DEFAULT_TOKENS.colors, bg: '#ffffff', surface: '#ffffff', text: '#999999', muted: '#aaaaaa', brand: '#eeeeee', success: '#cccccc', danger: '#ff9999' } };
    const issues = [...tokenContrast(grey), ...blockContrast([{ id: 'b1', type: 'text', color: '#888888' }, { id: 'b2', type: 'text', color: '#dddddd' }] as any, grey)];
    expect(issues).toHaveLength(8);
    translated(issues.flatMap((i) => [i.message, i.hint, i.excerpt!]), A11Y_TEXTS);
    expect(issues[0].message).toBe('Text auf Seitenhintergrund: Kontrast 2,85 : 1 (nötig: 4.5 : 1).');
    expect(dataText(issues[0].message, 'en', A11Y_TEXTS)).toBe('Text on the page background: contrast 2.85 : 1 (needed: 4.5 : 1).');
    expect(dataText(issues[0].message, 'es', A11Y_TEXTS)).toBe('Texto sobre el fondo de la página: contraste 2,85 : 1 (necesario: 4.5 : 1).');
    expect(issues[6].message).toMatch(/^Textfarbe #888888 auf #ffffff: Kontrast 3,\d\d : 1 \(reicht nur für große Schrift ab 24 px\)\.$/);
    expect(issues[7].message).toMatch(/^Textfarbe #dddddd auf #ffffff: Kontrast 1,\d\d : 1\.$/);
  });

  it('duplicates across pages keep the names of the pages', () => {
    const { facts } = checkSeo('<html><head><title>Über uns und mehr</title><meta name="description" content="Alles über uns"></head><body></body></html>');
    const [title, description] = siteSeoIssues([{ name: 'Start', facts }, { name: 'Über uns', facts }]);
    expect(title).toMatchObject({ message: 'Gleicher Seitentitel auf 2 Seiten: Start, Über uns.', hint: 'Jede Seite braucht einen eigenen Seitentitel, sonst konkurrieren die Seiten miteinander.' });
    expect(dataText(title.message, 'en', SEO_TEXTS)).toBe('Same page title on 2 pages: Start, Über uns.');
    expect(dataText(description.message, 'es', SEO_TEXTS)).toBe('La misma descripción en 2 páginas: Start, Über uns.');
  });
});

describe('in the app', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  let site: any;
  let page: any;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
    site = (await t.api.post('/api/funnels', { name: 'Testseite', kind: 'website' })).data;
    page = (await t.api.get(`/api/funnels/${site.id}`)).data.pages[0];
  });
  afterAll(() => t.close());
  const three = async (path: string, body?: unknown) => {
    const call = (h?: Record<string, string>) => (body === undefined ? t.api.get(path, h) : t.api.post(path, body, h));
    const [de, en, es] = [await call(), await call(EN), await call(ES)];
    expect([de.status, en.status, es.status]).toEqual([200, 200, 200]);
    return { de: de.data, en: en.data, es: es.data };
  };
  const issuesOf = (r: any) => [...(r.site?.issues ?? r.site ?? []), ...(r.pages ?? []).flatMap((p: any) => p.issues), ...(r.issues ?? [])];
  const check = (r: { de: any; en: any; es: any }) => {
    const de = issuesOf(r.de);
    expect(de.length).toBeGreaterThan(0);
    expect(de.flatMap((i) => germanWords(`${i.message} ${i.hint}`)).length).toBeGreaterThan(0);
    for (const x of [r.en, r.es]) {
      const list = issuesOf(x);
      expect(list.map((i) => [i.rule, i.level, i.count])).toEqual(de.map((i) => [i.rule, i.level, i.count]));
      expect(list.flatMap((i) => germanWords(`${i.message} ${i.hint}`, KEPT))).toEqual([]);
    }
  };

  it('SEO check of the site, and of any address', async () => {
    check(await three(`/api/funnels/${site.id}/seo`));
    const server: Server = createServer((_q, res) => res.setHeader('content-type', 'text/html').end('<html><body><p>kurz</p></body></html>')).listen(0, '127.0.0.1');
    await new Promise((r) => server.once('listening', r));
    const before = process.env.PGHL_ALLOW_PRIVATE_FETCH;
    process.env.PGHL_ALLOW_PRIVATE_FETCH = '1';
    try {
      const r = await three('/api/seo-audit', { url: `http://127.0.0.1:${(server.address() as AddressInfo).port}/` });
      check(r);
      expect(r.en.issues.map((i: any) => i.message)).toContain('The page runs without HTTPS.');
    } finally {
      if (before === undefined) delete process.env.PGHL_ALLOW_PRIVATE_FETCH;
      else process.env.PGHL_ALLOW_PRIVATE_FETCH = before;
      server.close();
    }
  });

  it('accessibility report with the list to check by hand, and the check of a draft', async () => {
    const r = await three(`/api/funnels/${site.id}/a11y`);
    check(r);
    expect(r.de.manual[0]).toMatch(/^Die ganze Seite nur mit der Tastatur bedienen/);
    expect(r.en.manual).toHaveLength(r.de.manual.length);
    expect([...r.en.manual, ...r.es.manual].flatMap((m: string) => germanWords(m))).toEqual([]);
    check(await three(`/api/funnel-pages/${page.id}/a11y`, { blocks: [{ type: 'image', src: '/x.png' }, { type: 'html', html: '<img src="a.png"><a href="#">mehr</a>' }] }));
  });

  it('the statement stays a German legal text, the notes about it follow the app', async () => {
    const r = await three(`/api/funnels/${site.id}/a11y/statement`, { apply: false });
    expect(r.de.missing).toContain('Kontakt-E-Mail für Rückmeldungen');
    expect(r.en.missing).toContain('Contact email for feedback');
    expect(r.en.notice).toMatch(/^Draft, not legal advice\./);
    expect(r.es.notice).toMatch(/^Borrador, no es asesoramiento legal\./);
    expect(r.en.html).toBe(r.de.html);
    expect(r.es.markdown).toBe(r.de.markdown);
    expect(r.en.markdown).toContain('Erklärung zur Barrierefreiheit');
  });

  it('the form for structured data', async () => {
    const r = await three(`/api/funnel-pages/${page.id}/schema`);
    expect(r.de.types.LocalBusiness.label).toBe('Lokales Unternehmen');
    expect(r.en.types.LocalBusiness).toMatchObject({ label: 'Local business', fields: expect.arrayContaining([{ key: 'zip', label: 'Postcode' }]) });
    expect(r.es.types.Event.label).toBe('Evento');
    expect(Object.keys(r.en.types)).toEqual(Object.keys(r.de.types));
  });
});
