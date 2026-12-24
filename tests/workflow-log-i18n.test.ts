import { readFileSync, readdirSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { errorText } from '../server/i18n/errors-en.js';
import { errorTextOf } from '../server/i18n/errors.js';
import { needLang } from '../server/i18n/packs.js';
import { localizeRunLog } from '../server/i18n/workflow-log.js';
import { PAUSED_RESULT } from '../server/modules/workflow-pause.js';
import { checkSyntax, evaluate } from '../server/services/expr.js';
import { dateOp, numberOp } from '../server/services/formatters.js';
import { whenText } from '../server/services/webinar-store.js';
import { filled, germanWords, sourceTexts } from './i18n-german.js';
import { newApp, runWorkflow, type T } from './wfx-helpers.js';

/**
 * Formulas, conversions and the run log of a workflow in the language of the web app (header x-pghl-lang): the messages of
 * services/expr.ts, formatters.ts and wfx-data.ts, and what each step says it did. The log is stored in German, and what people,
 * other apps or an AI wrote stays as it is.
 */
const errorTextEs = errorTextOf('es')!;
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
const SAY = { en: errorText, es: errorTextEs };

describe('messages of formulas and conversions', () => {
  it('every message has an English and a Spanish text, with and without its position (a new one needs its two lines)', () => {
    const texts = [
      ...sourceTexts('server/services/expr.ts', { calls: ['ExprError'] }).flatMap((x) => (x.includes('(Position') ? [x] : [x, `${x} (Position 7)`])),
      ...sourceTexts('server/services/formatters.ts', { calls: ['FormatError'] }),
      ...sourceTexts('server/services/wfx-data.ts', { calls: ['Error'] }),
    ];
    expect(texts.length).toBeGreaterThan(140);
    for (const key of texts) {
      const de = filled(key);
      for (const [lang, say] of Object.entries(SAY)) {
        expect(say(de), `${lang}: ${de}`).not.toBe(de);
        expect(germanWords(say(de)), `${lang}: ${say(de)}`).toEqual([]);
        if (key.endsWith('(Position 7)')) expect(say(de)).toMatch(lang === 'en' ? /\(position 7\)$/ : /\(posición 7\)$/);
      }
    }
  });

  it('says what is wrong with a formula, and shows what was typed', () => {
    const thrown = (run: () => unknown) => {
      try {
        run();
      } catch (e) {
        return (e as Error).message;
      }
      return 'nothing thrown';
    };
    for (const [de, message, en, es] of [
      [checkSyntax('(1 + 2'), '„)“ erwartet, gefunden: Ende (Position 6)', '“)” expected, but the text ends here (position 6)', 'Se esperaba «)», pero el texto termina aquí (posición 6)'],
      [checkSyntax('1 § 2'), 'Unerwartetes Zeichen „§“ (Position 2)', 'Unexpected character “§” (position 2)', 'Carácter inesperado «§» (posición 2)'],
      [thrown(() => evaluate('1 / 0')), 'Division durch 0', 'Division by 0', 'División entre 0'],
      [thrown(() => numberOp('round', 'fünf')), '„fünf“ ist keine Zahl', '“fünf” is not a number', '“fünf” no es un número'],
      [thrown(() => dateOp('format', 'übermorgen nicht')), '„übermorgen nicht“ ist kein Datum', '“übermorgen nicht” is not a date', '«übermorgen nicht» no es una fecha'],
    ] as [string, string, string, string][]) {
      expect(de).toBe(message);
      expect([errorText(de), errorTextEs(de)]).toEqual([en, es]);
    }
  });
});

const told = (log: any[]) => log.map((l) => String(l.error ?? l.result ?? ''));

describe('what a step says it did', () => {
  const say = (type: string, result: string) => (['en', 'es'] as const).map((lang) => localizeRunLog([{ type, result }], lang)[0].result);

  /** Pieces the steps put together; the finished sentences are in the next test. */
  const PIECES = [
    'Typeform: keine Antwort gefunden{v0}', ' für „{v0}“', 'Google Sheets: Zeile angehängt{v0}', ' ({v0} erwähnt)', 'War schon angemeldet', 'Liste mit {v0} Einträgen', ' (kein Treffer)',
    'Sprung zu {v0} ({v1}. Mal)', ' (Liste auf {v0} gekürzt, {v1} vorhanden)', ' · übernommen: {v0}', ' · nicht gefunden: {v0}', 'Wiederholung ab dem fehlgeschlagenen Schritt{v0}',
  ];

  it('every whole sentence of every step has an English and a Spanish text (a new step needs its lines)', () => {
    const files = ['server/modules', 'server/services'].flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.ts')).map((f) => `${d}/${f}`)).filter((f) => /registerActions|ActionOutcome|ActionDef|workflowActions|log\.push\(/.test(readFileSync(f, 'utf8')));
    const texts = [...new Set(files.flatMap((f) => sourceTexts(f, { props: ['result'] })))].filter((x) => !PIECES.includes(x) && germanWords(filled(x)).length);
    expect(texts.length).toBeGreaterThan(50);
    for (const key of texts) for (const x of say('x', filled(key))) expect(germanWords(x), `${key} → ${x}`).toEqual([]);
  });

  it('sentences the steps put together', () => {
    for (const [type, de, en, es] of [
      ['goto', 'Sprung zu Schritt 3.1 (2. Mal)', 'Jump to step 3.1 (no. 2)', 'Salto al paso 3.1 (n.º 2)'],
      ['loop', 'Element 2 von 3 (Liste auf 3 gekürzt, 7 vorhanden)', 'Item 2 of 3 (list cut to 3, there are 7)', 'Elemento 2 de 3 (lista recortada a 3, hay 7)'],
      ['http_request', 'GET api.example.com/v1/kunden → 200', 'GET api.example.com/v1/kunden → 200', 'GET api.example.com/v1/kunden → 200'],
      ['http_request', 'POST api.example.com/v1 → 201 nach 2 Versuchen · übernommen: a · nicht gefunden: c', 'POST api.example.com/v1 → 201 after 2 attempts · saved: a · not found: c', 'POST api.example.com/v1 → 201 tras 2 intentos · guardado: a · no encontrado: c'],
      ['array_op', 'Variable liste = Liste mit 3 Einträgen', 'Variable liste = list with 3 entries', 'Variable liste = lista con 3 entradas'],
      ['value_map', 'ja → nein (kein Treffer)', 'ja → nein (no match)', 'ja → nein (sin coincidencia)'],
      ['json_extract', '2 Werte übernommen · nicht gefunden: data.nope', '2 values saved · not found: data.nope', '2 valores guardados · no encontrado: data.nope'],
      ['inbox_note', 'Notiz gespeichert (2 erwähnt)', 'Note saved (2 mentioned)', 'Nota guardada (2 menciones)'],
      ['x', 'Wiederholung ab dem fehlgeschlagenen Schritt (http_request)', 'Repeated from the failed step (http_request)', 'Repetición desde el paso fallido (http_request)'],
      ['x', 'Typeform: keine Antwort gefunden für „Größe“', 'Typeform: no response found for “Größe”', 'Typeform: ninguna respuesta encontrada para «Größe»'],
      ['x', 'Google Sheets: Zeile angehängt (Kunden!A1)', 'Google Sheets: row added (Kunden!A1)', 'Google Sheets: fila añadida (Kunden!A1)'],
      ['webinar_register', `War schon angemeldet: „Größer werden“, ${whenText('2026-11-05T18:00:00Z', 'Europe/Berlin')}`, 'Was already registered: “Größer werden”, Thursday, 5 November 2026, 19:00 CET', 'Ya estaba inscrito: «Größer werden», jueves, 5 de noviembre de 2026, 19:00 CET'],
      ['ai_call', 'Nicht angerufen: Der Kontakt hat keine gültige Telefonnummer', 'Not called: The contact has no valid phone number', 'Sin llamada: El contacto no tiene un número de teléfono válido'],
      ['sequence_enroll', 'Nicht aufgenommen: Ist schon in dieser Sequenz', 'Not added: Already in this sequence', 'No añadido: Ya está en esta secuencia'],
    ] as [string, string, string, string][]) {
      expect(say(type, de), de).toEqual([en, es]);
    }
  });

  it('in any other language the date of a webinar has its own form, and nothing is German', async () => {
    await needLang('fr');
    const [line] = told(localizeRunLog([{ type: 'webinar_register', result: `War schon angemeldet: „Größer werden“, ${whenText('2026-11-05T18:00:00Z', 'Europe/Berlin')}` }], 'fr'));
    expect(line).toContain('jeudi 5 novembre 2026, 19:00 CET');
    expect(line).not.toMatch(/War schon|Donnerstag/);
  });

  it('a message to the team names its ways, in every mix', () => {
    const ways = ['App (2)', 'Push (1)', 'E-Mail (2)', 'SMS (3)'];
    for (let mix = 1; mix < 2 ** ways.length; mix++) {
      const used = ways.filter((_, i) => mix & (2 ** i)).join(', ');
      expect(say('notify_user', `Gemeldet über ${used}`), used).toEqual([`Reported by ${used.replace('E-Mail', 'email')}`, `Avisado por ${used.replace('E-Mail', 'correo')}`]);
    }
  });

  it('data stays as it is: names of tags, new values, the answer of an AI', () => {
    for (const [type, result] of [['add_tag', 'erreicht'], ['update_field', 'custom.antwort = ja'], ['update_field', 'custom.status = Rechnung erstellt'], ['agent_run', 'Lena: Notiz angelegt']]) expect(say(type, result), result).toEqual([result, result]);
    // … and inside a sentence of the server
    expect(say('set_fields', 'Variable antwort = nichts gefunden')).toEqual(['Variable antwort = nichts gefunden', 'Variable antwort = nichts gefunden']);
    const line = { type: 'x', result: 'Aufgabe angelegt', input: { text: 'Aufgabe angelegt' }, output: 'Aufgabe angelegt', step: 's1' };
    expect(localizeRunLog([line], 'en')).toEqual([{ ...line, result: 'Task created' }]);
    expect(localizeRunLog([line], null)).toEqual([line]);
  });

  it('… but not what the engine says about such a step: it is paused, or a test run left it out', () => {
    for (const type of ['add_tag', 'remove_tag', 'update_field', 'agent_run', 'mcp_tool']) {
      const lines = [{ type, result: PAUSED_RESULT, skipped: true }, { type, result: 'Trockenlauf: nicht ausgeführt', dry: true, not_run: true }];
      expect(told(localizeRunLog(lines, 'en')), type).toEqual(['Skipped: the step is paused', 'Dry run: not run']);
      expect(told(localizeRunLog(lines, 'es')), type).toEqual(['Omitido: el paso está en pausa', 'Simulación: no ejecutado']);
    }
  });
});

describe('in the app', () => {
  let t: T;
  beforeAll(async () => {
    t = await newApp();
  });
  afterAll(() => t.close());

  const STEPS = [
    { type: 'set_fields', rows: [{ field: 'city', value: 'Köln' }, { field: 'custom.quelle', value: 'Messe' }] },
    { type: 'copy_field', from: 'custom.quelle', to: 'city', only_if_empty: true },
    { type: 'clear_fields', rows: [{ field: 'custom.quelle' }] },
    { type: 'array_op', op: 'split', input: 'b,a,c', arg: ',', save_to: 'var.l' },
    { type: 'json_extract', input: '{"id": 77}', rows: [{ path: 'id', to: 'var.id' }, { path: 'nope', to: 'var.nope' }] },
    { type: 'loop', items: 'rot\ngrün', each: [{ type: 'set_variable', rows: [{ name: 'x', value: '1' }] }] },
    { type: 'find_contact', by: 'email', value: 'niemand@example.com' },
    { type: 'math', operation: 'divide', a: '1', b: '0', save_to: 'var.bad' },
    { type: 'math', operation: 'add', a: 'fünf', b: '1', save_to: 'var.bad' },
    { type: 'code', code: 'process.exit(1)', save_to: 'var.bad' },
  ];

  it('the history of a workflow: the same run in German, English and Spanish', async () => {
    const { wf, run, log } = await runWorkflow(t, STEPS);
    const stored = told(log);
    expect(stored).toEqual(expect.arrayContaining(['2 Felder gesetzt: city, custom.quelle', 'Division durch 0', 'Kein Kontakt gefunden']));
    for (const path of [`/api/workflow-runs/${run.id}`, `/api/workflows/${wf.id}/runs`]) {
      const read = async (h?: Record<string, string>) => {
        const { data } = await t.api.get(path, h);
        return told((data.runs ? data.runs[0] : data).log);
      };
      expect(await read(), path).toEqual(stored);
      const [en, es] = [await read(EN), await read(ES)];
      expect(en, path).toEqual(expect.arrayContaining(['2 fields set: city, custom.quelle', '1 value saved · not found: nope', 'Item 1 of 2', 'No contact found', 'Division by 0', 'A (“fünf”) is not a number']));
      expect(es, path).toEqual(expect.arrayContaining(['2 campos establecidos: city, custom.quelle', 'División entre 0']));
      for (const x of [...en, ...es]) expect(germanWords(x), x).toEqual([]);
    }
  });

  it('the test run: what a step would do, and how many were not run', async () => {
    const wf = (await t.api.post('/api/workflows', { name: 'Trockenlauf', trigger: { type: 'manual', config: {} }, steps: [...STEPS, { type: 'send_email', subject: 'Hallo', body: 'Text' }, { type: 'add_tag', tags: ['vip'] }, { type: 'update_field', field: 'city', value: 'Bonn', disabled: true }, { type: 'wait', amount: 2, unit: 'days' }] })).data;
    const run = async (h?: Record<string, string>) => (await t.api.post(`/api/workflows/${wf.id}/test-run`, {}, h)).data;
    const [de, en, es] = [await run(), await run(EN), await run(ES)];
    expect(told(de.log)).toContain('Trockenlauf: nicht ausgeführt');
    expect(told(en.log)).toContain('Dry run: not run');
    expect(told(es.log)).toContain('Simulación: no ejecutado');
    expect(told(de.log)).toContain(PAUSED_RESULT);
    expect(told(en.log)).toContain('Skipped: the step is paused');
    expect(de.summary.skipped).toBeGreaterThan(0);
    for (const x of [en, es]) {
      expect(x.summary).toEqual(de.summary);
      expect(told(x.log).flatMap((s) => germanWords(s))).toEqual([]);
    }
  });

  it('refuses a broken formula in the language of the web app', async () => {
    const save = async (step: object, h: Record<string, string>) => {
      const r = await t.api.post('/api/workflows', { name: 'kaputt', trigger: { type: 'manual', config: {} }, steps: [step] }, h);
      expect(r.status).toBe(400);
      return r.data.error;
    };
    expect(await save({ type: 'code', code: 'let = ' }, {})).toBe('Code-Schritt: Name der Variable erwartet (Position 4)');
    expect(await save({ type: 'code', code: 'let = ' }, EN)).toBe('Code step: The name of the variable is expected (position 4)');
    expect(await save({ type: 'if', name: 'Prüfung', expression: '1 +', conditions: [] }, EN)).toBe('Expression in “Prüfung”: Unexpected end (position 3)');
    expect(germanWords(await save({ type: 'if', name: 'Prüfung', expression: '1 +', conditions: [] }, ES))).toEqual([]);
  });
});
