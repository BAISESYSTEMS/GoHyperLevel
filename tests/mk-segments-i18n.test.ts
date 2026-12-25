import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { FIELD_COLUMNS, describe as inWords, type Group } from '../server/services/mk-segments.js';
import { ensureSunsetSegment } from '../server/services/mk-hygiene.js';
import { startTestApp } from './helpers.js';
import { germanWords } from './i18n-german.js';

/**
 * A segment in plain words, in the language of the web app (header x-pghl-lang): every condition has its sentence, names of tags,
 * campaigns and segments stay as they are, and the segment the list hygiene creates keeps working when somebody edits it in English.
 */
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
const g = (op: 'and' | 'or', ...items: any[]): Group => ({ type: 'group', op, items });

/** Every condition the builder offers, with and without a period, a campaign, a product … */
const period = (c: any) => [c, { ...c, days: 30 }];
const ALL: any[] = [
  ...[true, false].map((has) => ({ type: 'tag', tag: 'lead', has })),
  ...FIELD_COLUMNS.map((field) => ({ type: 'field', field, op: 'eq', value: 'x' })),
  ...['eq', 'neq', 'contains', 'not_contains', 'starts', 'empty', 'not_empty', 'gt', 'lt', 'gte', 'lte', 'before', 'after'].map((op) => ({ type: 'field', field: 'custom.budget', op, value: '100' })),
  ...['opened', 'clicked', 'not_opened', 'received'].flatMap((event) => ['', 'c1'].flatMap((campaign_id) => period({ type: 'email', event, campaign_id }))),
  ...period({ type: 'page', url_contains: '/preise' }),
  ...[true, false].flatMap((bought) => ['', 'p1'].flatMap((product_id) => period({ type: 'purchase', product_id, bought }))),
  ...[true, false].flatMap((submitted) => ['', 'f1'].flatMap((form_id) => period({ type: 'form', form_id, submitted }))),
  ...['email', 'sms', 'whatsapp'].flatMap((channel) => ['granted', 'missing'].map((state) => ({ type: 'consent', channel, state }))),
  ...['within', 'older_than', 'never'].map((op) => ({ type: 'activity', op, days: 30 })),
  ...['within', 'older_than'].map((op) => ({ type: 'created', op, days: 30 })),
  ...['active', 'inactive'].map((state) => ({ type: 'engagement', state, days: 180, min_received: 3 })),
  ...['ok', 'risky', 'invalid', 'unchecked'].map((verdict) => ({ type: 'email_check', verdict })),
  ...[true, false].map((value) => ({ type: 'dnd', value })),
  { type: 'segment', segment_id: 's1' },
];

describe('a definition in plain words', () => {
  it('every condition reads in English and in Spanish', () => {
    expect(ALL.length).toBeGreaterThan(75);
    for (const c of ALL) {
      const de = inWords(c);
      for (const lang of ['en', 'es'] as const) {
        const text = inWords(c, {}, lang);
        expect(text, `${lang}: ${de}`).not.toBe(de);
        expect(germanWords(text, ['WhatsApp']), `${lang}: ${text}`).toEqual([]);
      }
    }
  });

  it('names stay as they are, groups are connected in the same language', () => {
    const def = g('and', { type: 'email', event: 'opened', campaign_id: 'c1' }, { ...g('or', { type: 'tag', tag: 'nicht gekauft', negate: true }, { type: 'field', field: 'city', op: 'starts', value: 'Bad „Ort“' }), negate: true });
    const names = { campaign: () => 'Angebot für Neue' };
    expect(inWords(def, names)).toBe('(hat Kampagne „Angebot für Neue“ geöffnet UND NICHT ((NICHT (hat Tag „nicht gekauft“) ODER Ort beginnt mit „Bad „Ort““)))');
    expect(inWords(def, names, 'en')).toBe('(opened the campaign “Angebot für Neue” AND NOT ((NOT (has the tag “nicht gekauft”) OR City starts with “Bad „Ort“”)))');
    expect(inWords(def, names, 'es')).toBe('(abrió la campaña «Angebot für Neue» Y NO ((NO (tiene la etiqueta «nicht gekauft») O Ciudad empieza por «Bad „Ort“»)))');
    expect([null, 'en', 'es'].map((l) => inWords(g('and'), {}, l as 'en' | 'es' | null))).toEqual(['alle Kontakte', 'all contacts', 'todos los contactos']);
  });
});

describe('segments in the app', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
  });
  afterAll(() => t.close());

  it('list, live count and contacts say it in the language of the web app; other clients get German', async () => {
    const definition = g('and', { type: 'tag', tag: 'lead' }, { type: 'purchase', bought: false, product_id: '' });
    // names people give are theirs, also when they read like a text of the app
    const s = (await t.api.post('/api/segments', { name: 'Firma', description: 'hat gekauft', definition })).data;
    expect(s.summary).toBe('(hat Tag „lead“ UND hat nicht gekauft)');
    const en = (await t.api.get('/api/segments', EN)).data.find((x: any) => x.id === s.id);
    expect(en).toMatchObject({ name: 'Firma', description: 'hat gekauft', summary: '(has the tag “lead” AND did not buy anything)' });
    expect((await t.api.get(`/api/segments/${s.id}`, ES)).data.summary).toBe('(tiene la etiqueta «lead» Y no compró nada)');
    expect((await t.api.post('/api/segments/count', { definition }, ES)).data.summary).toBe('(tiene la etiqueta «lead» Y no compró nada)');
    expect((await t.api.get(`/api/segments/${s.id}/contacts`, EN)).data.summary).toBe(en.summary);
    expect((await t.api.get('/api/segments')).data.find((x: any) => x.id === s.id).summary).toBe(s.summary);
  });

  it('the segment of inactive contacts: translated on the way out, the same segment after an edit in English', async () => {
    const { id } = ensureSunsetSegment(t.app, t.api.location, 6);
    const de = (await t.api.get(`/api/segments/${id}`)).data;
    const en = (await t.api.get(`/api/segments/${id}`, EN)).data;
    const es = (await t.api.get(`/api/segments/${id}`, ES)).data;
    expect(de.description).toMatch(/^Automatisch angelegt: bekommen seit 6 Monaten Mails/);
    expect(en).toMatchObject({ name: 'Sunset: not opened for a long time', summary: '(received 3+ emails in 180 days but never opened or clicked AND without “Do not disturb”)' });
    for (const x of [en, es]) expect(germanWords(`${x.name} ${x.description} ${x.summary}`)).toEqual([]);
    expect((await t.api.get('/api/segments/meta', EN)).data.segments).toContainEqual({ id, name: en.name });
    const outer = await t.api.post('/api/segments', { name: 'x', definition: g('and', { type: 'segment', segment_id: id }) }, EN);
    expect(outer.data.summary).toBe('is in the segment “Sunset: not opened for a long time”');
    // saved from the English form: what was not changed stays as stored, so the list hygiene finds its segment again
    const edit = await t.api.raw(`/api/segments/${id}`, { method: 'PATCH', headers: { 'content-type': 'application/json', 'x-pghl': '1', 'x-location-id': t.api.location, cookie: t.api.cookie, ...EN }, body: JSON.stringify({ name: en.name, description: en.description, watch: true }) });
    expect(edit.status).toBe(200);
    expect((await t.api.get(`/api/segments/${id}`)).data).toMatchObject({ name: de.name, description: de.description, watch: 1 });
    expect(ensureSunsetSegment(t.app, t.api.location, 6).id).toBe(id);
  });
});
