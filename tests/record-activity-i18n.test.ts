import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { localizeRecordActivities, type RecordNames } from '../server/i18n/activity-log.js';
import * as W from '../server/i18n/data/activity-words.js';
import { OWN_OBJECT_TEXTS, RECORD_TEXTS } from '../server/i18n/data/record-activities.js';
import { linkText, type AssociationsService } from '../server/modules/associations.js';
import { contactName } from '../server/services/contacts.js';
import { CUSTOM_OBJECT_RE, STANDARD_PROPS, displayValue } from '../server/services/objects.js';
import { callsOf, filesWith, filled, germanWords, parsed, passed, textsOf } from './i18n-german.js';
import { newApp, type T } from './wfx-helpers.js';

/**
 * The history of companies and of the records of custom objects in the language of the web app (header x-pghl-lang). It is stored in
 * German; what the server says is translated when it is read, and the names, labels and values people typed stay as they are.
 */
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
const LANGS = ['en', 'es'] as const;
type Data = Record<string, any>;

const OWN: RecordNames['own'] = [
  { key: 'newsletter', label: 'Newsletter', type: 'checkbox' },
  { key: 'antwort', label: 'Antwort', type: 'text' },
  { key: 'telefon_2', label: 'Telefon', type: 'text' },
];
const say = (type: string, summary: string, data: Data = {}, objects: string[] = []) =>
  LANGS.map((lang) => localizeRecordActivities([{ type, summary, data }], lang, { builtin: type.startsWith('company.') ? STANDARD_PROPS.company : [], own: OWN, objects })[0].summary);

/** What fills the other gaps. */
const V = '3,21';
/** The words that read the same in the language, such as "API" and "Workflow". */
const SAME = LANGS.map((lang) => new Set(Object.values(W).flatMap((d) => Object.keys(d.en).filter((de) => d[lang][de] === de))));

/** The German left in a sentence, and the word of the server in its gap that stayed as it is although it reads differently. */
function problems(type: string, sentence: (x: string) => string, word?: string, data?: Data): string[] {
  const asData = say(type, sentence('§'), data);
  return say(type, sentence(word ?? V), data).flatMap((x, i) => {
    if (germanWords(x).length) return [`${sentence(word ?? V)} → ${x}`];
    return word && !SAME[i].has(word) && x === asData[i].replace('§', word) ? [`${LANGS[i]}: „${word}“ in: ${x}`] : [];
  });
}

describe('what the server writes', () => {
  it('every sentence has an English and a Spanish text, with the words in its gaps (a new one needs its two lines)', () => {
    const keys = new Set([RECORD_TEXTS, OWN_OBJECT_TEXTS].flatMap((d) => Object.keys(d.en)));
    const calls = [...filesWith('.log').flatMap((f) => callsOf(parsed(f), '.log')), ...callsOf(parsed('server/modules/object-schema.ts'), 'log')].filter((c) => c.arguments.length > 4);
    const missing: string[] = [];
    const elsewhere: string[] = [];
    const found: string[] = [];
    for (const call of calls) {
      const type = textsOf(call.arguments[3]).sentences[0].key;
      const { sentences, open } = textsOf(call.arguments[4]);
      elsewhere.push(...open.map((x) => x.getText()));
      for (const { key, gaps, at } of sentences) {
        found.push(key);
        if (!keys.has(key)) missing.push(`${key} (${at})`);
        else missing.push(...problems(type, () => filled(key, V)));
        gaps.forEach((gap, i) => {
          for (const word of textsOf(gap).sentences) if (/\p{L}{2}/u.test(word.key)) missing.push(...problems(type, (x) => filled(key.replace(`{v${i}}`, () => x), V), filled(word.key, V)));
        });
      }
    }
    expect(missing).toEqual([]);
    // a link has a sentence for each type of record: see "in the app"
    expect(elsewhere).toEqual(['linkText(type, info.name, c.kind)', 'linkText(type, name, c.kind)']);
    expect(found.sort()).toEqual([
      '{v0} angelegt',
      '{v0}: {v1} → {v2}',
      '{v0}: {v1} → {v2}',
      '„{v0}“ zusammengeführt',
      'Aufgabe „{v0}“ angelegt',
      'Aus {v0} ergänzt: {v1}',
      'Firma angelegt ({v0})',
      'Notiz hinzugefügt',
      'Zuständig geändert',
    ].sort());
  });

  it('the words that come from another file (a new one needs its two lines in data/activity-words.ts)', () => {
    const imports = passed('.upsert', 1, 'external_source').map((x) => `${x === 'hubspot' ? 'HubSpot' : x}-Import`);
    const sources = [...passed('createCompany', 3, 'source'), ...passed('upsertCompany', 3, 'source'), ...imports];
    expect(sources.sort()).toEqual(['API', 'CSV-Import', 'E-Mail-Domain', 'Formular: {v0}', 'HubSpot-Import', 'Kontakt', 'Workflow', 'manuell', 'umzug-{v0}-Import']);
    expect(sources.flatMap((word) => problems('company.created', (x) => `Firma angelegt (${x})`, filled(word, V)))).toEqual([]);
    expect(STANDARD_PROPS.company.flatMap((f) => problems('company.updated', (x) => `${x}: – → 1`, f.label, { changed: [f.key] }))).toEqual([]);
    const [on, off] = [true, false].map((v) => displayValue({ type: 'checkbox' }, v));
    expect(say('record.updated', `Newsletter: ${off} → ${on}`, { changed: ['newsletter'] })).toEqual(['Newsletter: no → yes', 'Newsletter: no → sí']);
  });

  it('sentences the server puts together', () => {
    const EXAMPLES: [type: string, de: string, en: string, es: string, data?: Data][] = [
      ['company.created', 'Firma angelegt (Formular: Kontakt)', 'Company created (Form: Kontakt)', 'Empresa creada (Formulario: Kontakt)'],
      ['company.created', 'Firma angelegt (umzug-hubspot-Import)', 'Company created (hubspot import)', 'Empresa creada (Importación de hubspot)'],
      ['opportunity.updated', 'Aus Formular: Größe ergänzt: value, custom.laufzeit', 'Added from Form: Größe: value, custom.laufzeit', 'Añadido desde Formulario: Größe: value, custom.laufzeit'],
      ['record.created', 'Prüfgerät angelegt', 'Prüfgerät created', 'Se ha creado: Prüfgerät'],
      ['association.added', 'Prüfgerät „Prüfgerät ohne Namen“ verknüpft', 'Prüfgerät “Prüfgerät without a name” associated', 'Se ha asociado: Prüfgerät «Prüfgerät sin nombre»'],
      ['association.added', `Kontakt „${contactName({})}“ verknüpft`, 'Contact “Unknown” associated', 'Contacto «Desconocido» asociado'],
      ['association.removed', `Kontakt „${contactName({})}“ entfernt`, 'Contact “Unknown” removed', 'Contacto «Desconocido» quitado'],
      ['association.removed', 'Kontakt „[gelöscht]“ entfernt', 'Contact “[deleted]” removed', 'Contacto «[eliminado]» quitado'],
      ['record.updated', 'Zuständig geändert', 'Owner changed', 'Responsable modificado', { changed: [] }],
      ['record.updated', 'Newsletter: – → nein · Antwort: a → b · Zuständig geändert', 'Newsletter: – → no · Antwort: a → b · Owner changed', 'Newsletter: – → no · Antwort: a → b · Responsable modificado', { changed: ['newsletter', 'antwort'] }],
      // the first field came with the object, the second one was added under the same label
      [
        'company.updated',
        'Telefon: – → 030 1234 · Telefon: 1 → 2 · Newsletter: nein → ja',
        'Phone: – → 030 1234 · Telefon: 1 → 2 · Newsletter: no → yes',
        'Teléfono: – → 030 1234 · Telefon: 1 → 2 · Newsletter: no → sí',
        { changed: ['phone', 'custom.telefon_2', 'custom.newsletter'] },
      ],
      // "Newsletter" had another label then
      [
        'company.updated',
        'Branche: – → Bau · Infopost: nein → ja · Antwort: a → b',
        'Industry: – → Bau · Infopost: no → yes · Antwort: a → b',
        'Sector: – → Bau · Infopost: no → sí · Antwort: a → b',
        { changed: ['industry', 'custom.newsletter', 'custom.antwort'] },
      ],
    ];
    for (const [type, de, en, es, data] of EXAMPLES) expect(say(type, de, data), de).toEqual([en, es]);
  });

  it('a long list of changes is stored with 480 characters: a word that broke off at its end is left out', () => {
    type Words = [de: string, en: string, es: string];
    const address: Words = ['Adresse: – → ', 'Address: – → ', 'Dirección: – → '];
    const answer: Words = ['Antwort: – → ', 'Antwort: – → ', 'Antwort: – → '];
    const EXAMPLES: [type: string, start: Words, end: Words, changed: string[]][] = [
      ['company.updated', address, [' · Lebenszyk', ' · …', ' · …'], ['address', 'lifecycle_stage']],
      ['company.updated', address, [' · Newsletter: nein → j', ' · Newsletter: no → …', ' · Newsletter: no → …'], ['address', 'custom.newsletter']],
      ['company.updated', ['Adresse: ', 'Address: ', 'Dirección: '], ['', ' → …', ' → …'], ['address', 'city']],
      ['record.updated', answer, [' · Zuständig geänd', ' · …', ' · …'], ['antwort']],
      ['record.updated', answer, [' · Zuständig geändert', ' · Owner changed', ' · Responsable modificado'], ['antwort']],
    ];
    for (const [type, start, end, changed] of EXAMPLES) {
      const value = 'x'.repeat(480 - start[0].length - end[0].length);
      const [de, en, es] = start.map((x, i) => x + value + end[i]);
      expect(say(type, de, { changed }), end[0]).toEqual([en, es]);
    }
  });
});

describe('what people typed', () => {
  it('stays as it is in every gap of every sentence, also when it is a sentence of the server', () => {
    const typed = 'Notiz hinzugefügt';
    expect(say('note.added', typed)).toEqual(['Note added', 'Nota añadida']);
    const changed = [RECORD_TEXTS, OWN_OBJECT_TEXTS]
      .flatMap((d) => Object.keys(d.en))
      .flatMap((key) => (key.match(/\{v\d\}/g) ?? []).map((gap) => filled(key.replace(gap, typed), V)))
      .flatMap((de) => ['x', 'record.created', 'record.updated'].flatMap((type) => say(type, de)).filter((x) => !x.includes(typed)).map((x) => `${de} → ${x}`));
    expect(changed).toEqual([]);
  });

  it('… and when it is a word the server uses elsewhere', () => {
    const EXAMPLES: [type: string, de: string, en: string, es: string, data?: Data, objects?: string[]][] = [
      ['company.created', 'Firma angelegt (Messe Köln)', 'Company created (Messe Köln)', 'Empresa creada (Messe Köln)'],
      ['association.added', 'Kontakt „Firma“ verknüpft', 'Contact “Firma” associated', 'Contacto «Firma» asociado'],
      ['association.added', 'Firma „Firma ohne Namen“ verknüpft', 'Company “Firma ohne Namen” associated', 'Empresa «Firma ohne Namen» asociada'],
      // only a contact goes by that word when it has no name
      ['association.added', 'Deal „Unbekannt“ verknüpft', 'Deal “Unbekannt” associated', 'Oportunidad «Unbekannt» asociada'],
      // people called an object of their own "Kontakt", "Firma" and "Aufgabe"
      ['association.added', 'Kontakt „Anna“ verknüpft', 'Kontakt “Anna” associated', 'Se ha asociado: Kontakt «Anna»', {}, ['Kontakt']],
      ['association.added', 'Kontakt „Unbekannt“ verknüpft', 'Kontakt “Unbekannt” associated', 'Se ha asociado: Kontakt «Unbekannt»', {}, ['Kontakt']],
      ['record.created', 'Firma angelegt', 'Firma created', 'Se ha creado: Firma', {}, ['Firma']],
      ['task.created', 'Aufgabe „Anrufen“ angelegt', 'Task “Anrufen” created', 'Tarea «Anrufen» creada', {}, ['Aufgabe']],
      // a value: typed into a text field, with separators and labels in it, of a field that is gone
      ['record.updated', 'Antwort: ja → nein', 'Antwort: ja → nein', 'Antwort: ja → nein', { changed: ['antwort'] }],
      ['record.updated', 'Antwort: – → Zuständig geändert', 'Antwort: – → Zuständig geändert', 'Antwort: – → Zuständig geändert', { changed: ['antwort'] }],
      [
        'company.updated',
        'Adresse: Weg 1 · Ort: Köln → Weg 2 · Beschreibung: – → Telefon: 1 · Ort: ja',
        'Address: Weg 1 · Ort: Köln → Weg 2 · Description: – → Telefon: 1 · Ort: ja',
        'Dirección: Weg 1 · Ort: Köln → Weg 2 · Descripción: – → Telefon: 1 · Ort: ja',
        { changed: ['address', 'description'] },
      ],
      ['company.updated', 'Ort: – → Köln · Alt: nein → ja', 'City: – → Köln · Alt: nein → ja', 'Ciudad: – → Köln · Alt: nein → ja', { changed: ['city', 'custom.alt'] }],
    ];
    for (const [type, de, en, es, data, objects] of EXAMPLES) expect(say(type, de, data, objects), de).toEqual([en, es]);
  });

  it('… and the rest of a row too', () => {
    const row = { id: 'a1', type: 'note.added', summary: 'Notiz hinzugefügt', data: { from: 'Notiz hinzugefügt' }, user_name: 'Notiz hinzugefügt', created_at: '2026-11-05T18:00:00Z' };
    expect(localizeRecordActivities([row], 'en', { builtin: [], own: [], objects: [] })).toEqual([{ ...row, summary: 'Note added' }]);
    // a sentence nobody knows, for example one of an older version
    expect(say('x', 'Etwas ganz anderes')).toEqual(['Etwas ganz anderes', 'Etwas ganz anderes']);
  });
});

describe('in the app', () => {
  let t: T;
  let caller: string;
  let company: string;
  let device: string;
  let record: string;
  beforeAll(async () => {
    t = await newApp();
    const post = async (path: string, body: Data) => {
      const r = await t.api.post(path, body);
      expect(r.status, `${path}: ${JSON.stringify(r.data)}`).toBe(200);
      return r.data;
    };
    const link = (from: [string, string], to: [string, string]) => post('/api/associations', { from_type: from[0], from_id: from[1], to_type: to[0], to_id: to[1] });
    await post('/api/properties', { object: 'company', label: 'Geprüft', type: 'checkbox' });
    device = (await post('/api/object-types', { singular: 'Prüfgerät', plural: 'Prüfgeräte', properties: [{ label: 'Geprüft', type: 'checkbox' }] })).key;
    const contact = (await post('/api/contacts', { first_name: 'Jörg', last_name: 'Groß', email: 'joerg@example.com' })).id;
    caller = (await post('/api/contacts', { phone: '+49301234567' })).id;
    // some imports bring contacts without a name, an email address or a phone number
    const nobody = (await post('/api/contacts', { first_name: 'X' })).id;
    await t.api.patch(`/api/contacts/${nobody}`, { first_name: '' });
    company = (await post('/api/companies', { name: 'Größe & Söhne', contact_ids: [contact, caller, nobody] })).id;
    record = (await post(`/api/objects/${device}/records`, { properties: { name: 'Müller 3' } })).id;
    await t.api.patch(`/api/companies/${company}`, { industry: 'Dach · Holz', size: '11-50', custom: { geprueft: true } });
    await post(`/api/companies/${company}/notes`, { body: 'Ruft wieder an' });
    await post(`/api/companies/${company}/tasks`, { title: 'Anrufen' });
    await post(`/api/companies/${company}/merge`, { from_id: (await post('/api/companies', { name: 'Söhne' })).id });
    await t.api.patch(`/api/objects/${device}/records/${record}`, { properties: { geprueft: true }, owner_id: t.app.db.get('SELECT id FROM users')!.id });
    await post(`/api/objects/${device}/records/${record}/notes`, { body: 'Ruft wieder an' });
    const others: [string, string][] = [
      ['contact', contact],
      ['contact', nobody],
      ['task', (await post('/api/tasks', { title: 'Prüfen' })).id],
      ['pm_project', (await post('/api/pm/projects', { name: 'Köln Süd' })).id],
      ['opportunity', (await post('/api/opportunities', { name: 'Dach', contact_id: contact, pipeline_id: (await t.api.get('/api/pipelines')).data[0].id })).id],
    ];
    for (const other of others) await link([device, record], other);
    const { association_id } = (await t.api.get(`/api/associations?type=${device}&id=${record}&to_type=opportunity`)).data[0];
    await t.api.del(`/api/associations/${association_id}`);
    await link([device, record], ['company', company]);
  });
  afterAll(() => t.close());

  const COMPANY: [de: string, en: string, es: string][] = [
    ['Firma angelegt (manuell)', 'Company created (manual)', 'Empresa creada (manual)'],
    ['Kontakt „Jörg Groß“ verknüpft', 'Contact “Jörg Groß” associated', 'Contacto «Jörg Groß» asociado'],
    ['Kontakt „+49301234567“ verknüpft', 'Contact “+49301234567” associated', 'Contacto «+49301234567» asociado'],
    ['Kontakt „Unbekannt“ verknüpft', 'Contact “Unknown” associated', 'Contacto «Desconocido» asociado'],
    [
      'Branche: – → Dach · Holz · Größe (Mitarbeitende): – → 11-50 · Geprüft: – → ja',
      'Industry: – → Dach · Holz · Size (employees): – → 11-50 · Geprüft: – → yes',
      'Sector: – → Dach · Holz · Tamaño (empleados): – → 11-50 · Geprüft: – → sí',
    ],
    ['Notiz hinzugefügt', 'Note added', 'Nota añadida'],
    ['Aufgabe „Anrufen“ angelegt', 'Task “Anrufen” created', 'Tarea «Anrufen» creada'],
    ['„Söhne“ zusammengeführt', '“Söhne” merged', '«Söhne» fusionada'],
    ['Firma angelegt (manuell)', 'Company created (manual)', 'Empresa creada (manual)'], // came along with "Söhne"
    ['Deal „Dach“ verknüpft', 'Deal “Dach” associated', 'Oportunidad «Dach» asociada'], // the deal of its contact
    ['Prüfgerät „Müller 3“ verknüpft', 'Prüfgerät “Müller 3” associated', 'Se ha asociado: Prüfgerät «Müller 3»'],
  ];
  const RECORD: [de: string, en: string, es: string][] = [
    ['Prüfgerät angelegt', 'Prüfgerät created', 'Se ha creado: Prüfgerät'],
    ['Geprüft: – → ja · Zuständig geändert', 'Geprüft: – → yes · Owner changed', 'Geprüft: – → sí · Responsable modificado'],
    ['Notiz hinzugefügt', 'Note added', 'Nota añadida'],
    ['Kontakt „Jörg Groß“ verknüpft', 'Contact “Jörg Groß” associated', 'Contacto «Jörg Groß» asociado'],
    ['Kontakt „Unbekannt“ verknüpft', 'Contact “Unknown” associated', 'Contacto «Desconocido» asociado'],
    ['Aufgabe „Prüfen“ verknüpft', 'Task “Prüfen” associated', 'Tarea «Prüfen» asociada'],
    ['Projekt (Planung) „Köln Süd“ verknüpft', 'Project (planning) “Köln Süd” associated', 'Proyecto (planificación) «Köln Süd» asociado'],
    ['Deal „Dach“ verknüpft', 'Deal “Dach” associated', 'Oportunidad «Dach» asociada'],
    ['Deal „Dach“ entfernt', 'Deal “Dach” removed', 'Oportunidad «Dach» quitada'],
    ['Firma „Größe & Söhne“ verknüpft', 'Company “Größe & Söhne” associated', 'Empresa «Größe & Söhne» asociada'],
  ];
  type Get = (path: string) => Promise<any>;
  /** The history as each of the routes gives it, and what has to be in it. */
  const READERS: [name: string, id: () => string, expected: typeof COMPANY, read: (get: Get) => Promise<Data[]>][] = [
    ['the timeline of the company', () => company, COMPANY, async (get) => (await get(`/api/companies/${company}`)).timeline.filter((x: Data) => x.kind === 'company')],
    ['the history of the company', () => company, COMPANY, (get) => get(`/api/companies/${company}/activities`)],
    ['the record', () => record, RECORD, async (get) => (await get(`/api/objects/${device}/records/${record}`)).activities],
  ];
  const as = (headers?: Record<string, string>): Get => async (path) => (await t.api.get(path, headers)).data;
  const texts = (rows: Data[]) => rows.map(({ id, summary }) => ({ id, summary })).sort((a, b) => (a.id < b.id ? -1 : 1));
  const stored = (id: string) => texts(t.app.db.all('SELECT id, summary FROM record_activities WHERE record_id = ?', id));

  it('the same history in German, English and Spanish, and not in German for anybody else', async () => {
    for (const [name, id, expected, read] of READERS) {
      const before = stored(id());
      const [de, en, es] = [await read(as()), await read(as(EN)), await read(as(ES))];
      expect(texts(de), name).toEqual(before);
      [de, en, es].forEach((rows, i) => expect(rows.map((r) => r.summary).sort(), name).toEqual(expected.map((x) => x[i]).sort()));
      for (const r of [...en, ...es]) expect(germanWords(r.summary, ['Prüfgerät', 'Geprüft']), r.summary).toEqual([]);
      const fr = texts(await read(as({ 'x-pghl-lang': 'fr' })));
      expect(fr.filter((r, i) => r.summary === before[i].summary), name).toEqual([]);
      expect(stored(id())).toEqual(before);
    }
  });

  it('the timeline of a company names the contact of an entry: the word for one without a name is translated too', async () => {
    const names = async (get: Get) => [...new Set((await get(`/api/companies/${company}`)).timeline.filter((x: Data) => x.contact_id === caller).map((x: Data) => x.contact_name))];
    expect([await names(as()), await names(as(EN)), await names(as(ES))]).toEqual([['Unbekannt'], ['Unknown'], ['Desconocido']]);
  });

  it('an API key gets German', async () => {
    const { key } = (await t.api.post('/api/api-keys', { name: 'Zapier' })).data;
    const byKey: Get = async (path) => (await t.api.raw(path, { headers: { authorization: `Bearer ${key}`, 'x-location-id': t.api.location } })).json();
    for (const [name, id, , read] of READERS) expect(texts(await read(byKey)), name).toEqual(stored(id()));
  });

  it('a link is a whole sentence for every type of record, in German the same as before (a new type needs its lines in LINK_TEXTS and the dictionary)', () => {
    const types = (t.app.services.associations as AssociationsService).types(t.api.location);
    expect(types.map((x) => x.type).sort()).toEqual(['company', 'contact', 'opportunity', device, 'pm_project', 'task', 'ticket'].sort());
    for (const type of types) {
      for (const [kind, word] of [['linked', 'verknüpft'], ['unlinked', 'entfernt']] as const) {
        expect(linkText(type, 'Größe', kind)).toBe(`${type.label} „Größe“ ${word}`);
        if (!CUSTOM_OBJECT_RE.test(type.type)) expect(Object.keys(RECORD_TEXTS.en)).toContain(linkText(type, '{v0}', kind));
      }
    }
  });
});
