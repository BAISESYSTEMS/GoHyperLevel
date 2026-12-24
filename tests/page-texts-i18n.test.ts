import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { errorText } from '../server/i18n/errors-en.js';
import { errorTextOf } from '../server/i18n/errors.js';
import { needLang } from '../server/i18n/packs.js';
import { dataText } from '../server/i18n/data.js';
import { COMMUNITY_IMPORT_TEXTS } from '../server/i18n/data/community-import.js';
import { localizeCase } from '../server/i18n/data/dunning.js';
import { scoreText } from '../server/i18n/data/lead-scoring.js';
import { PROVIDERS, VIDEO_PROVIDERS } from '../server/modules/social.js';
import { SCORE_OPS, describeRule, describeStored, type ScoreRule } from '../server/services/lead-scoring.js';
import { setPostizFetch } from '../server/services/postiz.js';
import { startTestApp } from './helpers.js';
import { filled, germanWords, sourceTexts } from './i18n-german.js';

/**
 * Texts of the server that a page shows as they come, in the language of the web app (header x-pghl-lang): platforms of the social
 * planner, hints on quotes, failed payments, the dry run of a community import, the lead score. Without the header: German, as stored.
 */
const errorTextEs = errorTextOf('es')!;
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
const LANGS = ['en', 'es'] as const;

let t: Awaited<ReturnType<typeof startTestApp>>;
let loc = '';
beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
  loc = t.api.location;
}, 60_000);
afterAll(async () => {
  setPostizFetch();
  await t.close();
});
/** The same answer in German, English and Spanish. */
const inAll = async <T>(path: string, pick: (data: any) => T): Promise<[T, T, T]> => [pick((await t.api.get(path)).data), pick((await t.api.get(path, EN)).data), pick((await t.api.get(path, ES)).data)];

describe('platforms of the social planner', () => {
  it('the channels name their platform, and so do the messages', async () => {
    const all = [...Object.keys(PROVIDERS), ...Object.keys(VIDEO_PROVIDERS)];
    setPostizFetch((async (input: any) => {
      const path = new URL(String(input)).pathname;
      const data = path.endsWith('/integrations') ? all.map((x) => ({ id: `int-${x}`, name: `Malerei ${x}`, identifier: x, picture: '', disabled: false, profile: null })) : { connected: true };
      return new Response(JSON.stringify(data), { status: 200, headers: { 'content-type': 'application/json' } });
    }) as unknown as typeof fetch);
    expect((await t.api.patch('/api/agency/social', { url: 'https://postiz.test', api_key: 'good-key' })).status).toBe(200);
    for (const x of all) expect((await t.api.put(`/api/agency/social/channels/int-${x}`, { location_ids: [loc] })).status).toBe(200);
    const [de, en, es] = await inAll('/api/social', (d) => Object.fromEntries(d.channels.map((c: any) => [c.identifier, c.label])));
    expect(Object.keys(de).sort()).toEqual([...all].sort());
    expect([de['linkedin-page'], en['linkedin-page'], es['linkedin-page']]).toEqual(['LinkedIn-Seite', 'LinkedIn page', 'Página de LinkedIn']);
    expect([de.gmb, en.gmb, es.gmb]).toEqual(['Google Unternehmensprofil', 'Google Business Profile', 'Perfil de empresa de Google']);
    expect([en.x, es.x]).toEqual([de.x, de.x]);
    for (const x of [...Object.values(en), ...Object.values(es)]) expect(germanWords(String(x)), String(x)).toEqual([]);
    const tooLong = async (h: Record<string, string>) => (await t.api.post('/api/social/posts', { integration_ids: ['int-linkedin-page'], content: 'a'.repeat(3100), type: 'draft' }, h)).data.error;
    expect(await tooLong({})).toBe('Zu lang für LinkedIn-Seite: 3100 von max. 3000 Zeichen');
    expect(await tooLong(EN)).toBe('Too long for LinkedIn (page): 3100 of max. 3000 characters');
    expect(await tooLong(ES)).toBe('Demasiado largo para LinkedIn (página): 3100 de máx. 3000 caracteres');
  });
});

describe('a quote', () => {
  const quote = async (body: any = {}) => {
    const contact = (await t.api.post('/api/contacts', { email: `kundin${Math.random()}@kunde.example`, first_name: 'Erika', last_name: 'Kundin' })).data;
    const pipe = (await t.api.post('/api/pipelines', { name: 'Vertrieb', stages: ['Neu', 'Gewonnen'] })).data;
    const deal = (await t.api.post('/api/opportunities', { pipeline_id: pipe.id, contact_id: contact.id, name: 'Projekt', value: 0 })).data;
    const r = await t.api.post('/api/quotes', { deal_id: deal.id, items: [{ name: 'Paket', qty: 1, price_cents: 90000, tax_rate: 19 }], ...body });
    expect(r.status, JSON.stringify(r.data)).toBe(200);
    return r.data;
  };
  const send = async (id: string) => expect((await t.api.post(`/api/quotes/${id}/send`, { deliver: false })).status).toBe(200);

  it('names what is due when the customer accepts', async () => {
    for (const [payment, de, en, es] of [
      [{ mode: 'deposit', type: 'percent', value: 30 }, 'Anzahlung 30 %', 'deposit of 30%', 'anticipo del 30 %'],
      [{ mode: 'deposit', type: 'percent', value: 33.33 }, 'Anzahlung 33,33 %', 'deposit of 33.33%', 'anticipo del 33,33 %'],
      [{ mode: 'deposit', type: 'amount', value: 10000 }, 'Anzahlung', 'deposit', 'anticipo'],
      [{ mode: 'full' }, 'Gesamtbetrag', 'total amount', 'importe total'],
    ] as [object, string, string, string][]) {
      const q = await quote({ payment });
      expect(await inAll(`/api/quotes/${q.id}`, (d) => d.due_on_accept.label)).toEqual([de, en, es]);
    }
  });

  it('the hint: replaced by a newer version, or withdrawn for a reason somebody typed', async () => {
    const v1 = await quote({ payment: { mode: 'none' } });
    await send(v1.id);
    const v2 = (await t.api.post(`/api/quotes/${v1.id}/duplicate`, {})).data;
    await send(v2.id);
    expect(await inAll(`/api/quotes/${v1.id}`, (d) => d.note)).toEqual(['Ersetzt durch Version 2', 'Replaced by version 2', 'Sustituido por la versión 2']);
    const typed = await t.api.post(`/api/quotes/${v2.id}/void`, { reason: 'Kontakt nicht gefunden' }, EN);
    expect(typed.data).toMatchObject({ status: 'void', note: 'Kontakt nicht gefunden' });
  });

  it('the hint: why the invoice of an accepted quote could not be sent', async () => {
    const q = await quote({ payment: { mode: 'full' } });
    await send(q.id);
    const token = (t.app.db.get('SELECT public_token FROM deal_quotes WHERE id = ?', q.id) as any).public_token;
    const sig = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    // the account wants complete invoices only, and has not filled in its company data yet
    expect((await t.api.put('/api/invoice-settings', { finalise_strict: true })).status).toBe(200);
    expect((await t.api.post(`/api/public/quotes/${token}/accept`, { name: 'Erika Kundin', agree: true, signature: sig })).status).toBe(200);
    const [de, en, es] = await inAll(`/api/quotes/${q.id}`, (d) => d.note);
    expect(de).toMatch(/^Die Rechnung zu Angebot .+ liegt als Entwurf bereit, wurde aber nicht gesendet: Die Rechnung kann noch nicht festgeschrieben werden: /);
    expect(en).toMatch(/^The invoice for quote .+ is ready as a draft but was not sent: The invoice cannot be finalised yet: /);
    expect(es).toMatch(/^La factura del presupuesto .+ está lista como borrador, pero no se ha enviado: /);
    // stored with 300 characters: the last reason breaks off in the middle of a word
    expect(de).toHaveLength(300);
    for (const x of [en, es]) {
      expect(germanWords(x), x).toEqual([]);
      expect(x).toMatch(/ · …$/);
      expect(x.split(' · ')).toHaveLength(de.split(' · ').length);
    }
  });
});

describe('failed subscription payments', () => {
  /** What the history says: [kind, German, English, Spanish]. */
  const LINES: [string, string, string, string][] = [
    ['started', 'Zahlung braucht eine Bestätigung (z. B. 3-D Secure)', 'The payment needs to be confirmed (e.g. 3-D Secure)', 'El pago necesita una confirmación (p. ej., 3-D Secure)'],
    ['started', 'Versuch 1, nächster 5.11.2026', 'Attempt 1, the next one on 5 Nov 2026', 'Intento 1, el próximo el 5 nov 2026'],
    ['started', 'Versuch 4, Stripe versucht es nicht mehr', 'Attempt 4; Stripe will not try again', 'Intento 4; Stripe no lo intentará más'],
    ['failed_again', 'Versuch 2', 'Attempt 2', 'Intento 2'],
    ['message_first', 'email + sms', 'email + sms', 'email + sms'],
    ['message_reminder', 'email (manuell)', 'email (by hand)', 'email (a mano)'],
    ['message_final', 'email (Jörg Müller)', 'email (Jörg Müller)', 'email (Jörg Müller)'],
    ['message_failed', 'Kein Kanal erreichbar', 'No channel available', 'Ningún canal disponible'],
    ['message_failed', 'Der Kontakt hat keine E-Mail-Adresse', 'The contact has no email address', 'El contacto no tiene dirección de correo electrónico'],
    ['retry_ok', 'Von Hand erneut versucht', 'Tried again by hand', 'Reintentado a mano'],
    ['retry_ok', 'Eigener Versuch an Tag 3', 'Own attempt on day 3', 'Intento propio el día 3'],
    ['retry_failed', 'Your card was declined.', 'Your card was declined.', 'Your card was declined.'],
    ['final', 'Stripe versucht es nicht mehr; Zugang: paused', 'Stripe will not try again; access: paused', 'Stripe no lo intentará más; acceso: en pausa'],
    ['final', 'Abo unbezahlt; Zugang: active', 'Subscription unpaid; access: active', 'Suscripción impagada; acceso: activo'],
    ['final', 'Abo beendet; Zugang: active', 'Subscription ended; access: active', 'Suscripción finalizada; acceso: activo'],
    ['final', 'Stripe hat das Abo beendet; Zugang: active', 'Stripe ended the subscription; access: active', 'Stripe ha finalizado la suscripción; acceso: activo'],
    ['final', 'Ratenplan ausgefallen; Zugang: revoked', 'Payment plan defaulted; access: revoked', 'Plan de pago a plazos impagado; acceso: retirado'],
    ['final', '14 Tage nach dem ersten Fehlschlag; Zugang: paused', '14 days after the first failure; access: paused', '14 días después del primer fallo; acceso: en pausa'],
    ['subscription_canceled', 'Abo bei Stripe beendet', 'Subscription ended at Stripe', 'Suscripción finalizada en Stripe'],
    ['access_off', 'Versuch Eins', 'Versuch Eins', 'Versuch Eins'], // a name
    ['card_updated', 'Neue Zahlungsmethode gespeichert', 'New payment method saved', 'Nuevo método de pago guardado'],
    ['recovered', 'Zahlung eingegangen', 'Payment received', 'Pago recibido'],
    ['recovered', 'Zahlung eingegangen, Zugang wieder aktiv', 'Payment received, access is active again', 'Pago recibido, el acceso vuelve a estar activo'],
    ['recovered', 'Abo wieder aktiv', 'Subscription is active again', 'La suscripción vuelve a estar activa'],
    ['recovered', 'Abo wieder aktiv, Zugang wieder aktiv', 'Subscription and access are active again', 'La suscripción y el acceso vuelven a estar activos'],
    ['closed', 'von Hand geschlossen', 'closed by hand', 'cerrado a mano'],
    ['closed', 'Versuch gescheitert', 'Versuch gescheitert', 'Versuch gescheitert'], // typed by a person
  ];

  it('the history of a case and why it ended', async () => {
    const at = '2026-11-01T10:00:00.000Z';
    const add = (id: string, status: string, closed_reason: string) =>
      t.app.db.insert('dunning_cases', { id, location_id: loc, stripe_subscription: `sub_${id}`, status, closed_reason, first_failed_at: at, last_failed_at: at, created_at: at, updated_at: at });
    add('c1', 'failed', '14 Tage nach dem ersten Fehlschlag');
    add('c2', 'closed', 'Versuch gescheitert');
    add('c3', 'closed', 'Abo gekündigt');
    LINES.forEach(([kind, detail], i) => t.app.db.insert('dunning_events', { id: `e${i}`, case_id: 'c1', location_id: loc, at: new Date(Date.parse(at) + i * 1000).toISOString(), kind, detail }));
    const [de, en, es] = await inAll('/api/dunning/cases/c1', (d) => d.events.map((e: any) => e.detail));
    expect(de).toEqual(LINES.map((l) => l[1]));
    expect(en).toEqual(LINES.map((l) => l[2]));
    expect(es).toEqual(LINES.map((l) => l[3]));
    const reasons = await inAll('/api/dunning/cases', (d) => ['c1', 'c2', 'c3'].map((id) => d.find((c: any) => c.id === id).closed_reason));
    expect(reasons).toEqual([
      ['14 Tage nach dem ersten Fehlschlag', 'Versuch gescheitert', 'Abo gekündigt'],
      ['14 days after the first failure', 'Versuch gescheitert', 'Subscription cancelled'],
      ['14 días después del primer fallo', 'Versuch gescheitert', 'Suscripción cancelada'],
    ]);
  });

  it('in any other language the day of the next attempt has its own form, and nothing is German', async () => {
    await needLang('fr');
    const { events } = localizeCase({ status: 'failed', closed_reason: '', events: [{ kind: 'started', detail: 'Versuch 1, nächster 5.11.2026' }] }, 'fr');
    expect(events[0].detail).toContain('5 nov. 2026');
    expect(events[0].detail).not.toMatch(/Versuch|nächster/);
  });

  it('knows every text of the module (a new one needs its lines in DUNNING_TEXTS and in the list above)', () => {
    /** Pieces that are put together; the finished sentences are in the list above. */
    const PIECES = ['message_{v0}', 'de-DE', 'Versuch {v0}{v1}', ', nächster {v0}', ', Stripe versucht es nicht mehr', '{v0}; Zugang: {v1}', ', Zugang wieder aktiv', 'Abo {v0}'];
    const texts = ['server/modules/dunning.ts', 'server/modules/dunning-billing.ts'].flatMap((f) => sourceTexts(f, { calls: ['caseEvent', 'finalize', 'recover', 'app.services.dunning.caseEvent'], props: ['closed_reason'] }));
    expect(texts.length).toBeGreaterThan(12);
    for (const key of texts.filter((x) => !PIECES.includes(x) && !/^(SELECT|UPDATE) /.test(x))) {
      for (const lang of LANGS) {
        const text = localizeCase({ status: 'failed', closed_reason: filled(key, '7') }, lang).closed_reason;
        expect(germanWords(text), `${key} → ${text}`).toEqual([]);
        expect(text === filled(key, '7'), `${lang}: ${key} has no entry`).toBe(false);
      }
    }
  });
});

describe('the dry run of a community import', () => {
  it('knows every hint (a new one needs its two lines)', () => {
    const texts = sourceTexts('server/services/community-import.ts', { calls: ['warnings.push', 'out.warnings.push'], props: ['reason', 'problem'] });
    expect(texts.length).toBeGreaterThan(14);
    for (const key of texts) {
      for (const lang of LANGS) {
        const text = dataText(filled(key), lang, COMMUNITY_IMPORT_TEXTS);
        expect(text, `${lang}: ${key} has no entry`).not.toBe(filled(key));
        expect(germanWords(text), text).toEqual([]);
      }
    }
  });

  it('members and posts: the hints change language, what the file says does not', async () => {
    const g = (await t.api.post('/api/community/groups', { name: 'Größer werden' })).data;
    const csv = 'FirstName,LastName,Email,Joined,Points\nAnna,Muster,anna@example.de,irgendwann,12\nDora,Doppelt,anna@example.de,,\nEmil,Ohne,keine-adresse,,\n';
    const members = async (h: Record<string, string> = {}) => (await t.api.post(`/api/community/groups/${g.id}/import/members/preview`, { csv }, h)).data;
    const [de, en, es] = [await members(), await members(EN), await members(ES)];
    expect(de.items.map((i: any) => i.reason)).toEqual(['Datum „irgendwann“ nicht erkannt – es gilt heute', 'Steht schon weiter oben in der Datei', 'Keine gültige E-Mail-Adresse']);
    expect(en.items.map((i: any) => i.reason)).toEqual(['Date “irgendwann” not recognised; today is used', 'Already further up in the file', 'Not a valid email address']);
    expect(es.items.map((i: any) => i.reason)).toEqual(['Fecha «irgendwann» no reconocida; se usa la de hoy', 'Ya aparece más arriba en el archivo', 'No es una dirección de correo válida']);
    expect(de.warnings.length).toBeGreaterThan(0);
    for (const x of [en, es]) {
      expect(x.warnings).toHaveLength(de.warnings.length);
      expect(x.warnings.flatMap((w: string) => germanWords(w))).toEqual([]);
      expect(x.items.map((i: any) => i.name)).toEqual(de.items.map((i: any) => i.name));
    }
    const files = [{ name: 'a.md', content: '---\ntitle: Kein Kanal\nchannel: Gibt es nicht\n---\nText ![x](bild.png)' }, { name: 'b.md', content: '# Nur ein Titel' }];
    const posts = async (h: Record<string, string> = {}) => (await t.api.post(`/api/community/groups/${g.id}/import/posts/preview`, { files }, h)).data.items;
    const [pde, pen, pes] = [await posts(), await posts(EN), await posts(ES)];
    const channel = pde[0].channel_name;
    expect(pde[0].warnings).toEqual([`Kanal „Gibt es nicht“ gibt es nicht – der Beitrag kommt nach „${channel}“`, 'Bilder mit lokalem Pfad werden nicht übernommen']);
    expect(pen[0]).toMatchObject({ title: 'Kein Kanal', warnings: [`There is no channel “Gibt es nicht”; the post goes to “${channel}”`, 'Images with a local path are not imported'] });
    expect(pes[0].warnings[0]).toBe(`No existe el canal «Gibt es nicht»; la publicación va a «${channel}»`);
    expect([pde[1].problem, pen[1].problem, pes[1].problem]).toEqual(['Der Beitrag hat keinen Text', 'The post has no text', 'La publicación no tiene texto']);
  });
});

describe('the lead score of a contact', () => {
  it('why it changed and what gave the points', async () => {
    await t.api.post('/api/custom-fields', { label: 'Größe', key: 'groesse', type: 'number' });
    const c = (await t.api.post('/api/contacts', { first_name: 'Anna', email: 'anna@softwerk.example', source: 'Größte Messe', custom: { groesse: '5000' } })).data;
    const rules = [
      { kind: 'property', field: 'source', op: 'equals', value: 'Größte Messe', points: 10 },
      { kind: 'property', field: 'custom.groesse', op: 'gt', value: '1000', points: 20 },
      { kind: 'property', field: 'tag', op: 'not_has', value: 'für später', points: 5 },
      { kind: 'property', field: 'phone', op: 'empty', points: 1 },
      { kind: 'property', field: 'email', op: 'not_empty', points: 1, label: 'Quelle ist bekannt' },
    ];
    expect((await t.api.post('/api/lead-scoring/models', { name: 'Vertrieb', max_score: 30, rules })).status).toBe(200);
    await t.app.events.flush();
    t.app.db.insert('lead_score_history', { id: 'h1', location_id: loc, model_id: t.app.db.get<any>('SELECT id FROM lead_score_models WHERE location_id = ?', loc)!.id, contact_id: c.id, score: 5, previous: null, label: '', reason: 'E-Mail geöffnet', created_at: '2020-01-01T00:00:00.000Z' });
    const [de, en, es] = await inAll(`/api/lead-scoring/contacts/${c.id}`, (d) => ({ points: d.scores[0].breakdown.map((b: any) => b.label), why: d.history.map((h: any) => h.reason), keys: Object.keys(d.scores[0]) }));
    expect(de.points).toEqual(['Quelle ist Größte Messe', 'Größe größer als 1000', 'ohne Tag „für später“', 'Telefon ist leer', 'Quelle ist bekannt', 'Höchstwert 30']);
    expect(en.points).toEqual(['Source is Größte Messe', 'Größe greater than 1000', 'without the tag “für später”', 'Phone is empty', 'Quelle ist bekannt', 'Maximum 30']);
    expect(es.points).toEqual(['Origen es Größte Messe', 'Größe mayor que 1000', 'sin la etiqueta «für später»', 'Teléfono está vacío', 'Quelle ist bekannt', 'Valor máximo 30']);
    expect([de.why, en.why, es.why]).toEqual([['Regeln geändert', 'E-Mail geöffnet'], ['Rules changed', 'Email opened'], ['Reglas modificadas', 'Correo abierto']]);
    expect(de.keys).not.toContain('rules');
    const again = await t.api.post(`/api/lead-scoring/contacts/${c.id}/recalculate`, {}, EN);
    expect(again.data.scores[0].breakdown[0].label).toBe('Source is Größte Messe');
    expect(JSON.parse(t.app.db.get<any>('SELECT breakdown FROM lead_scores WHERE contact_id = ?', c.id)!.breakdown)[0].label).toBe('Quelle ist Größte Messe');
    // a paused model keeps its points when its rules change: the card still says what gave them
    const model = t.app.db.get<any>('SELECT id, rules FROM lead_score_models WHERE location_id = ?', loc)!;
    const changed = JSON.parse(model.rules).map((r: any) => (r.field === 'phone' ? { ...r, field: 'website' } : r));
    expect((await t.api.patch(`/api/lead-scoring/models/${model.id}`, { active: false, rules: changed })).status).toBe(200);
    const paused = await inAll(`/api/lead-scoring/contacts/${c.id}`, (d) => d.scores[0].breakdown[3].label);
    expect(paused).toEqual(['Telefon ist leer', 'Phone is empty', 'Teléfono está vacío']);
  });

  it('every reason, field and operator has a text (a new one needs its two lines)', () => {
    const source = readFileSync(new URL('../server/modules/lead-scoring.ts', import.meta.url), 'utf8');
    const listed = [...source.slice(source.indexOf('const REASONS'), source.indexOf('for (const [type, reason]')).matchAll(/'[a-z_.]+': '([^']+)'/g)].map((m) => m[1]);
    const reasons = [...listed, ...sourceTexts('server/modules/lead-scoring.ts', { calls: ['recompute', 'recomputeContact', 'queue'] }).filter((x) => /^\p{Lu}/u.test(x))];
    expect(reasons).toEqual(expect.arrayContaining(['Kontakt angelegt', 'Firma geändert', 'Nächtliche Neuberechnung', 'Manuell neu berechnet']));
    const fields = ['source', 'email', 'phone', 'company', 'website', 'city', 'postal_code', 'country', 'first_name', 'last_name', 'company.industry', 'company.size', 'company.lifecycle_stage', 'company.city', 'company.country', 'company.domain', 'attribution.first_source', 'attribution.last_source', 'attribution.first_medium', 'attribution.last_medium', 'attribution.first_campaign', 'attribution.last_campaign', 'attribution.touches', 'company.custom.x', 'tag'];
    for (const lang of LANGS) {
      for (const r of reasons) {
        expect(scoreText(r, lang), `${lang}: ${r} has no entry`).not.toBe(r);
        expect(germanWords(scoreText(r, lang)), r).toEqual([]);
      }
      for (const field of fields) {
        for (const op of SCORE_OPS) {
          const rule = { id: 'r', kind: 'property', label: '', points: 1, field, op, value: '7' } as ScoreRule;
          const text = describeRule(rule, {}, lang);
          expect(germanWords(text), `${describeRule(rule)} → ${text}`).toEqual([]);
          expect(text, `${lang}: ${field} ${op}`).not.toBe(describeRule(rule));
          // from the stored German description: the same (the name of an own field is only known with its rule)
          if (!field.includes('custom.')) expect(describeStored(describeRule(rule), lang)).toBe(text);
        }
      }
      expect(scoreText('Inaktivität (−10 % je 30 Tage)', lang)).toBe(lang === 'en' ? 'Inactivity (−10% per 30 days)' : 'Inactividad (−10 % cada 30 días)');
    }
  });
});

it('the messages of these pages', () => {
  for (const [de, en, es] of [
    ['Kein Kontakt zugeordnet', 'No contact assigned', 'Ningún contacto asignado'],
    ['Kein Kanal erreichbar (E-Mail oder Telefon fehlt)', 'No channel available (email or phone is missing)', 'Ningún canal disponible (falta el correo o el teléfono)'],
  ]) expect([errorText(de), errorTextEs(de)]).toEqual([en, es]);
});
