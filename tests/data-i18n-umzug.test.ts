import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { UMZUG_TEXTS } from '../server/i18n/data/umzug.js';
import type { DnsResolver } from '../server/services/umzug-mailcheck.js';
import { startTestApp } from './helpers.js';

/**
 * Umzug (migration assistant) and its mail delivery check in English and Spanish: the server sends its own texts in the
 * language of the web app (header x-pghl-lang) and German to every other client; keys, ids, source names, field labels of
 * the mapping and DNS values stay as they are.
 */
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
const GERMAN = /[äöüÄÖÜß]|\b(der|die|das|und|nicht|ist|für|von|mit|bei|kein|keine)\b/i;

let t: Awaited<ReturnType<typeof startTestApp>>;
const upload = async (name: string, body: string, headers: Record<string, string> = {}) => {
  const r = await t.api.raw(`/api/umzug/files?source=mailchimp&name=${encodeURIComponent(name)}&kind=contacts`, {
    method: 'POST',
    headers: { cookie: t.api.cookie, 'x-pghl': '1', 'x-location-id': t.api.location, 'content-type': 'application/octet-stream', ...headers },
    body: Buffer.from(body),
  });
  return { status: r.status, data: await r.json() };
};

/** The registry texts the wizard shows, in a fixed order (so German and translation can be compared side by side). */
const registryTexts = (r: any): string[] =>
  r.sources
    .flatMap((s: any) => [s.tagline, ...s.howto, ...s.limits, ...s.credentials.flatMap((c: any) => [c.label, c.hint]), ...s.parts.flatMap((p: any) => [p.label, p.note ?? '']), ...s.exports.flatMap((x: any) => [x.label, x.describe])])
    .concat(r.file_kinds.flatMap((k: any) => [k.label, k.describe]));
const shape = (r: any) => r.sources.map((s: any) => [s.key, s.label, s.credentials.map((c: any) => [c.key, c.secret]), s.parts.map((p: any) => [p.key, p.on]), s.exports.map((x: any) => [x.key, x.accept])]);

beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
  t.app.services.umzugSleep = async () => undefined;
  t.app.services.umzugPauseMs = 0;
});
afterAll(() => t.close());

describe('the Umzug dictionary', () => {
  it('has the same keys in English and Spanish with the same placeholders', () => {
    const keys = Object.keys(UMZUG_TEXTS.en);
    expect(keys.length).toBeGreaterThan(800);
    expect(Object.keys(UMZUG_TEXTS.es)).toEqual(keys);
    const ph = (s: string) => (s.match(/\{v\d\}/g) ?? []).sort().join();
    expect(keys.filter((k) => ph(k) !== ph(UMZUG_TEXTS.en[k]) || ph(k) !== ph(UMZUG_TEXTS.es[k]))).toEqual([]);
    expect(keys.filter((k) => !UMZUG_TEXTS.en[k].trim() || !UMZUG_TEXTS.es[k].trim())).toEqual([]);
  });
});

describe('Umzug in the language of the web app', () => {
  it('sends the source registry translated, and German without the header', async () => {
    const de = (await t.api.get('/api/umzug')).data;
    const en = (await t.api.get('/api/umzug', EN)).data;
    const es = (await t.api.get('/api/umzug', ES)).data;
    expect(shape(en)).toEqual(shape(de));
    expect(shape(es)).toEqual(shape(de));
    const mc = (r: any) => r.sources.find((s: any) => s.key === 'mailchimp');
    expect(mc(de).tagline).toBe('Audiences, Kontakte mit Tags und Status, Segmente, Vorlagen');
    expect(mc(en).tagline).toBe('Audiences, contacts with tags and status, segments, templates');
    expect(mc(es).tagline).toBe('Audiences, contactos con etiquetas y estado, segmentos, plantillas');
    expect(mc(en).label).toBe('Mailchimp');
    // every German text of the registry has a translation (side by side: same position in both answers)
    const [d, e, s] = [registryTexts(de), registryTexts(en), registryTexts(es)];
    expect(e.length).toBe(d.length);
    expect(d.filter((x, i) => GERMAN.test(x) && e[i] === x)).toEqual([]);
    expect(d.filter((x, i) => GERMAN.test(x) && s[i] === x)).toEqual([]);
    expect(en.file_kinds.map((k: any) => k.key)).toEqual(de.file_kinds.map((k: any) => k.key));
    expect(en.file_kinds.find((k: any) => k.key === 'contacts').label).toBe('Contacts (CSV)');
    expect(es.file_kinds.find((k: any) => k.key === 'contacts').label).toBe('Contactos (CSV)');
  });

  it('describes an uploaded file and the preview in the app language; field labels stay as the source names them', async () => {
    const up = await upload('liste.csv', 'Vorname,Nachname\nAnna,Alt\nBen,Bau\n', EN);
    expect(up.status, JSON.stringify(up.data)).toBe(200);
    expect(up.data.detected).toBe('Mailchimp: Contacts (CSV)');
    expect((await t.api.get('/api/umzug')).data.files[0].detected).toBe('Mailchimp: Kontakte (CSV)');
    expect((await t.api.get('/api/umzug', ES)).data.files[0].detected).toBe('Mailchimp: Contactos (CSV)');

    const body = { source: 'mailchimp', origin: 'file', file_ids: [up.data.id], parts: ['contacts'] };
    const de = (await t.api.post('/api/umzug/preview', body)).data;
    const en = (await t.api.post('/api/umzug/preview', body, EN)).data;
    const es = (await t.api.post('/api/umzug/preview', body, ES)).data;
    expect(de.warnings).toEqual(['In „liste.csv“ habe ich keine E-Mail-Spalte gefunden – Kontakte ohne E-Mail und Telefon werden übersprungen.']);
    expect(en.warnings).toEqual(['I found no email column in “liste.csv” – contacts without email and phone are skipped.']);
    expect(es.warnings).toEqual(['No he encontrado ninguna columna de correo en «liste.csv»: los contactos sin correo ni teléfono se omiten.']);
    expect(de.counts.map((c: any) => c.label)).toEqual(['Kontakte']);
    expect(en.counts.map((c: any) => c.label)).toEqual(['Contacts']);
    expect(es.counts.map((c: any) => c.label)).toEqual(['Contactos']);
    // the mapping is keyed by the source's field labels: they and the mapping itself are the same in every language
    expect(en.fields).toEqual(de.fields);
    expect(es.mapping).toEqual(de.mapping);
    expect(en.label).toBe(de.label);
  });

  it('sends a job (steps, report, log) translated and keeps ids, states and the time of each log line', async () => {
    const up = await upload('kontakte.csv', 'Email Address,First Name\nanna@example.com,Anna\nben@example.com,Ben\n');
    const start = await t.api.post('/api/umzug/dry-run', { source: 'mailchimp', origin: 'file', file_ids: [up.data.id], parts: ['contacts'] }, EN);
    expect(start.status, JSON.stringify(start.data)).toBe(200);
    await t.app.services.umzug.idle();
    const de = (await t.api.get(`/api/umzug/jobs/${start.data.id}`)).data;
    const en = (await t.api.get(`/api/umzug/jobs/${start.data.id}`, EN)).data;
    const es = (await t.api.get(`/api/umzug/jobs/${start.data.id}`, ES)).data;
    expect(de.status).toBe('done');
    for (const x of [en, es]) {
      expect([x.id, x.status, x.kind, x.source, x.source_label, x.step, x.percent]).toEqual([de.id, de.status, de.kind, de.source, de.source_label, de.step, de.percent]);
      expect(x.steps.map((s: any) => [s.id, s.done])).toEqual(de.steps.map((s: any) => [s.id, s.done]));
      expect(x.report.map((l: any) => [l.key, l.created, l.updated])).toEqual(de.report.map((l: any) => [l.key, l.created, l.updated]));
      expect(x.log.map((l: string) => l.split(' ')[0])).toEqual(de.log.map((l: string) => l.split(' ')[0]));
    }
    expect(de.steps.map((s: any) => s.label)).toContain('Kontakte');
    expect(en.steps.map((s: any) => s.label)).toContain('Contacts');
    expect(es.steps.map((s: any) => s.label)).toContain('Contactos');
    expect(de.log.map((l: string) => l.replace(/^\S+ /, ''))).toEqual(['Probelauf gestartet', 'Kontakte: fertig', 'Probelauf fertig – es wurde nichts geschrieben']);
    expect(en.log.map((l: string) => l.replace(/^\S+ /, ''))).toEqual(['Dry run started', 'Contacts: done', 'Dry run finished – nothing was written']);
    expect(es.log.map((l: string) => l.replace(/^\S+ /, ''))).toEqual(['Prueba iniciada', 'Contactos: terminado', 'Prueba terminada: no se ha escrito nada']);
    expect(en.report.filter((l: any) => GERMAN.test(l.label))).toEqual([]);
    // the list of jobs and the overview carry the same translation
    expect((await t.api.get('/api/umzug/jobs', EN)).data[0].log).toBeUndefined();
    expect((await t.api.get('/api/umzug/jobs', EN)).data[0].steps).toEqual(en.steps);
    expect((await t.api.get('/api/umzug', ES)).data.jobs[0].steps).toEqual(es.steps);
  });

  it('answers a refused connection in the app language', async () => {
    const put = (headers: Record<string, string>) =>
      t.api.raw('/api/umzug/connections/activecampaign', {
        method: 'PUT',
        headers: { cookie: t.api.cookie, 'x-pghl': '1', 'x-location-id': t.api.location, 'content-type': 'application/json', ...headers },
        body: JSON.stringify({ url: 'http://example.com', api_key: 'abc' }),
      });
    const de = await put({});
    const en = await put(EN);
    const es = await put(ES);
    expect([de.status, en.status, es.status]).toEqual([400, 400, 400]);
    expect((await de.json()).error).toBe('Die Adresse muss wie https://meinekonto.api-us1.com aussehen (Einstellungen → Entwickler)');
    expect((await en.json()).error).toBe('The address must look like https://myaccount.api-us1.com (Settings → Developer)');
    expect((await es.json()).error).toBe('La dirección debe tener el formato https://micuenta.api-us1.com (Configuración → Desarrollador)');
  });
});

/** A domain without any record: every check fails. */
const emptyZone: DnsResolver = {
  resolveTxt: async () => [],
  resolveMx: async () => [],
  resolveCname: async () => [],
  resolve4: async () => [],
};

describe('mail delivery check in the language of the web app', () => {
  it('sends verdicts, problems and steps translated; DNS values and domains stay', async () => {
    t.app.services.mailDns = emptyZone;
    const de = (await t.api.post('/api/mail-domains/check', { domain: 'kunde.de' })).data;
    const en = (await t.api.get(`/api/mail-domains/${de.id}`, EN)).data;
    const es = (await t.api.get(`/api/mail-domains/${de.id}`, ES)).data;
    expect(de.summary).toMatch(/repariert werden\.$/);
    expect(en.summary).toMatch(/need to be fixed\.$/);
    expect(es.summary).toMatch(/^Hay que reparar /);
    const spf = (r: any) => r.result.checks.find((c: any) => c.key === 'spf');
    expect(spf(de).summary).toBe('Kein SPF-Eintrag gefunden');
    expect(spf(en).summary).toBe('No SPF record found');
    expect(spf(es).summary).toBe('No se ha encontrado ningún registro SPF');
    expect(spf(en).records.map((r: any) => [r.type, r.host, r.value])).toEqual(spf(de).records.map((r: any) => [r.type, r.host, r.value]));
    expect(spf(en).steps[1]).toBe('Create a TXT record: type TXT, host/name “@”, value as copied below (if your provider appends the domain automatically, enter only the short host).');
    for (const x of [en, es]) {
      expect([x.id, x.domain, x.status, x.result.status]).toEqual([de.id, de.domain, de.status, de.result.status]);
      expect(x.result.checks.map((c: any) => [c.key, c.status])).toEqual(de.result.checks.map((c: any) => [c.key, c.status]));
    }
    const texts = (r: any) => r.result.checks.flatMap((c: any) => [c.label, c.summary, ...c.problems, ...c.steps, ...c.records.map((x: any) => x.note ?? '')]);
    expect(texts(en).filter((x: string) => GERMAN.test(x))).toEqual([]);
    const list = (await t.api.get('/api/mail-domains', EN)).data;
    expect(list.rules.map((r: any) => r.key)).toEqual(['auth', 'dmarc', 'unsub', 'spam']);
    expect(list.rules[0].label).toBe('SPF and DKIM are set up (ideally both)');
    expect((await t.api.get('/api/mail-domains')).data.rules[0].label).toBe('SPF und DKIM sind eingerichtet (am besten beides)');
  });
});
