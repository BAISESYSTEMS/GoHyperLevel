import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { cogneeApp, type CogneeApp } from './cognee-helpers.js';
import { AI_SETTINGS_TEXTS } from '../server/i18n/data/ai-settings';
import { dataText } from '../server/i18n/data';
import { PRESETS, presetOut } from '../server/services/ai-presets';
import { CATALOG } from '../server/services/cognee/model';

const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
const DE = { 'x-pghl-lang': 'de' };
const en = AI_SETTINGS_TEXTS.en;
const es = AI_SETTINGS_TEXTS.es;
/** Reads as German (provider names and key formats such as "sk-…" or "Nebius Token Factory" do not). */
const GERMAN = /[äöüÄÖÜß]|\b(der|die|das|des|dem|den|ein|eine|einen|und|oder|nicht|ist|für|von|mit|im|zum|zur|bei|kein|keine|meist|falls|je|aus)\b|^(Text|Video|Musik|Sprachausgabe|Transkription|Zusammenfassungen|Deutschland|Frankreich|EU)$|Benutzerdefiniert|Modelle|erzeugen|verstehen|-Proxy|Auth-Token/;
const untranslated = (texts: string[]) => texts.filter((s) => GERMAN.test(s) && !(Object.hasOwn(en, s) && Object.hasOwn(es, s)));

describe('AI settings screens in English and Spanish', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
  });
  afterAll(() => t.close());

  it('has a translation for every preset, capability and usage text and the KI-Studio hint, and sends them only to the web app', async () => {
    const de = (await t.api.get('/api/ai-connections/presets')).data;
    // German for every other client, exactly as before.
    expect(de.presets).toEqual(JSON.parse(JSON.stringify(PRESETS.map(presetOut))));
    expect((await t.api.get('/api/ai-connections/presets', DE)).data).toEqual(de);
    const texts: string[] = [
      ...de.presets.flatMap((p: any) => [p.label, p.key_hint, p.note, p.eu?.region, p.eu?.note]),
      ...de.capabilities.map((c: any) => c.label),
      ...de.usages.map((u: any) => u.label),
    ].filter(Boolean);
    expect(texts.length).toBeGreaterThan(150);
    expect(untranslated(texts)).toEqual([]);

    const e = (await t.api.get('/api/ai-connections/presets', EN)).data;
    const s = (await t.api.get('/api/ai-connections/presets', ES)).data;
    for (const x of [e, s]) {
      // Same ids, models, prices and switches: only the texts differ.
      expect(x.presets.map((p: any) => [p.id, p.models, p.price, p.base_url, p.tags])).toEqual(de.presets.map((p: any) => [p.id, p.models, p.price, p.base_url, p.tags]));
      expect(x.usages.map((u: any) => [u.id, u.capability])).toEqual(de.usages.map((u: any) => [u.id, u.capability]));
      expect(x.auth_styles).toEqual(de.auth_styles);
    }
    const by = (x: any, id: string) => x.presets.find((p: any) => p.id === id);
    expect(by(e, 'openai').label).toBe('OpenAI');
    expect(by(e, 'ionos').eu).toMatchObject({ region: 'Germany', source: by(de, 'ionos').eu.source });
    expect(by(s, 'ionos').eu.region).toBe('Alemania');
    expect(by(e, 'custom').label).toBe('Custom (OpenAI-compatible)');
    expect(by(s, 'together').key_hint).toBe('Clave de API');
    expect(by(e, 'mistral').note).toContain('“Mistral AI – EU endpoint”');
    expect(e.usages.find((u: any) => u.id === 'agent').label).toBe('AI agent (chat & tools)');
    expect(s.capabilities.find((c: any) => c.id === 'image').label).toBe('Generar imágenes');

    // KI-Studio without a connected provider (before the next test connects some).
    const mDe = (await t.api.get('/api/genmedia/meta')).data;
    expect(mDe.message).toBe('Bitte zuerst unter Einstellungen → KI-Anbieter (BYOK) einen Anbieter verbinden');
    expect((await t.api.get('/api/genmedia/meta', EN)).data.message).toBe('Please connect a provider under Settings → AI providers (BYOK) first');
    expect((await t.api.get('/api/genmedia/connections', ES)).data.message).toBe('Primero conecta un proveedor en Configuración → Proveedores de IA (BYOK)');
  });

  it('translates connection names, status lines and the test result, but not names people typed', async () => {
    const created = (await t.api.post('/api/ai-connections', { provider: 'kie_llm', api_key: 'kie-key-abcdef123456', models: { text: 'claude-sonnet-4-5' } })).data;
    const own = (await t.api.post('/api/ai-connections', { provider: 'openrouter', label: 'Mein Router', api_key: 'sk-or-v1-ownkey123456', models: { text: 'openai/gpt-5-mini' } })).data;
    t.app.db.run('UPDATE ai_connections SET status = ?, status_message = ? WHERE id = ?', 'warning', 'Verbunden – aber das Modell „claude-x“ steht nicht in der Liste des Anbieters (Freitext ist trotzdem erlaubt).', created.id);
    process.env.PGHL_OPENAI_API_KEY = 'sk-test-server-key-1234567890';
    try {
      const de = (await t.api.get('/api/ai-connections')).data;
      const e = (await t.api.get('/api/ai-connections', EN)).data;
      const s = (await t.api.get('/api/ai-connections', ES)).data;
      const conn = (x: any, id: string) => x.connections.find((c: any) => c.id === id);
      expect(conn(de, created.id)).toMatchObject({ label: 'kie.ai (Claude-Modelle)', provider_label: 'kie.ai (Claude-Modelle)' });
      expect(conn(e, created.id)).toMatchObject({ label: 'kie.ai (Claude models)', provider_label: 'kie.ai (Claude models)', status: 'warning' });
      expect(conn(e, created.id).status_message).toBe('Connected – but the model “claude-x” is not in the provider\'s list (free text is still allowed).');
      expect(conn(s, created.id).status_message).toBe('Conectado, pero el modelo «claude-x» no está en la lista del proveedor (aun así se permite texto libre).');
      expect(conn(e, own.id).label).toBe('Mein Router');
      expect(conn(de, 'implicit:env-openai').label).toBe('OpenAI (Server-Schlüssel)');
      expect(conn(e, 'implicit:env-openai').label).toBe('OpenAI (server key)');
      expect(conn(s, 'implicit:env-openai').label).toBe('OpenAI (clave del servidor)');
      expect(e.connections.map((c: any) => [c.id, c.provider, c.models, c.key_hint])).toEqual(de.connections.map((c: any) => [c.id, c.provider, c.models, c.key_hint]));
      expect(e.routing.location).toEqual(de.routing.location);
    } finally {
      delete process.env.PGHL_OPENAI_API_KEY;
    }
  });

  it('sends the Denkstufe, the model lists and the usage purposes in the language of the web app', async () => {
    const de = (await t.api.get('/api/ai-effort')).data;
    const e = (await t.api.get('/api/ai-effort', EN)).data;
    const s = (await t.api.get('/api/ai-effort', ES)).data;
    expect(de.efforts.map((x: any) => x.label)).toEqual(['niedrig', 'mittel', 'hoch', 'maximal (xhigh)']);
    expect(e.efforts.map((x: any) => x.label)).toEqual(['low', 'medium', 'high', 'maximum (xhigh)']);
    expect(s.efforts.map((x: any) => x.id)).toEqual(de.efforts.map((x: any) => x.id));
    expect(untranslated([...de.caps.map((c: any) => c.label), de.note])).toEqual([]);
    expect(e.caps.map((c: any) => [c.id, c.effective, c.source])).toEqual(de.caps.map((c: any) => [c.id, c.effective, c.source]));
    expect(e.note).toBe(en[de.note]);
    expect(s.caps.find((c: any) => c.id === 'voice').label).toBe('Agente telefónico de IA');

    const pDe = (await t.api.get('/api/ai/provider')).data;
    const pEn = (await t.api.get('/api/ai/provider', EN)).data;
    expect(untranslated(pDe.openai.models.map((m: any) => m.label))).toEqual([]);
    expect(pEn.openai.models.map((m: any) => m.id)).toEqual(pDe.openai.models.map((m: any) => m.id));
    expect(pEn.openai.models[0].label).toBe('GPT-5 mini – fast & low-cost (recommended)');
    expect(pEn.providers).toEqual(pDe.providers);

    const aDe = (await t.api.get('/api/ai/settings')).data;
    const aEs = (await t.api.get('/api/ai/settings', ES)).data;
    expect(untranslated(aDe.models.map((m: any) => m.label))).toEqual([]);
    expect(aEs.models[0]).toEqual({ id: aDe.models[0].id, label: 'Claude Sonnet 5.5 – rápido y económico (recomendado)' });
    expect(aEs.settings).toEqual(aDe.settings);

    const uDe = (await t.api.get('/api/ai/usage')).data;
    const uEn = (await t.api.get('/api/ai/usage', EN)).data;
    expect(Object.keys(uEn.purposes)).toEqual(Object.keys(uDe.purposes));
    expect(untranslated(Object.values(uDe.purposes) as string[])).toEqual([]);
    expect(uEn.purposes).toMatchObject({ suggest: 'Reply suggestion', mcp: 'MCP', snapshot_translate: 'Snapshot translation' });
  });

  it('sends the ChatGPT subscription texts in the language of the web app', async () => {
    const de = (await t.api.get('/api/ai-subscriptions')).data;
    const e = (await t.api.get('/api/ai-subscriptions', EN)).data;
    const s = (await t.api.get('/api/ai-subscriptions', ES)).data;
    expect(untranslated([...de.uses.flatMap((u: any) => [u.label, u.hint]), ...de.notes, de.features.claude.reason])).toEqual([]);
    expect(e.uses.map((u: any) => u.id)).toEqual(de.uses.map((u: any) => u.id));
    expect(e.uses[0].label).toBe('My AI agent chats');
    expect(s.features.claude.reason).toBe(es[de.features.claude.reason]);
    expect(e.features.chatgpt.state).toBe(de.features.chatgpt.state);

  });
});

describe('the memory (Cognee) screens in English and Spanish', () => {
  let c: CogneeApp | undefined;
  afterEach(async () => {
    await c?.close();
    c = undefined;
  });

  it('has a translation for every data type and every connection test step', async () => {
    const catalog = Object.values(CATALOG).flatMap((x) => [x.label, x.description, x.warning ?? '']).filter(Boolean);
    expect(catalog.filter((x) => !(Object.hasOwn(en, x) && Object.hasOwn(es, x)))).toEqual([]);

    const k = (c = await cogneeApp());
    await k.connect();
    const de = (await k.admin('POST', '/api/agency/cognee/test', {})).data;
    const e = (await k.admin('POST', '/api/agency/cognee/test', {}, EN)).data;
    const s = (await k.admin('POST', '/api/agency/cognee/test', {}, ES)).data;
    expect(e.steps.map((x: any) => [x.key, x.ok])).toEqual(de.steps.map((x: any) => [x.key, x.ok]));
    expect(e.steps.map((x: any) => x.label)).toEqual(['Server reachable', 'Access control', 'Sign-in', 'Read datasets']);
    expect(s.steps.map((x: any) => x.label)).toEqual(['Servidor accesible', 'Control de acceso', 'Inicio de sesión', 'Leer datasets']);
    e.steps.forEach((x: any, i: number) => expect(x.detail, de.steps[i].detail).not.toBe(de.steps[i].detail));
    expect(e.steps[2].detail).toBe('Signed in as gohigh@example.com.');
    expect((await k.admin('GET', '/api/agency/cognee', undefined, EN)).data.access_control_hint).toMatch(/^ENABLE_BACKEND_ACCESS_CONTROL=true must be set/);
  });

  it('sends data types, warnings and hits in the language of the web app', async () => {
    const k = (c = await cogneeApp());
    await k.connect();
    const ct = (await k.at(k.A)('POST', '/api/contacts', { first_name: 'Jürgen', last_name: 'Müller' })).data;
    await k.at(k.A)('POST', `/api/contacts/${ct.id}/notes`, { body: 'Kuchen bestellt, Lieferung montags.' });
    await k.share(k.A, { notes: true, contacts: true });

    const st = (await k.at(k.A)('GET', '/api/cognee/admin/status')).data;
    const stEn = (await k.at(k.A)('GET', '/api/cognee/admin/status', undefined, EN)).data;
    const stEs = (await k.at(k.A)('GET', '/api/cognee/admin/status', undefined, ES)).data;
    expect(st.warnings.find((w: any) => w.level === 'info').text).toBe('Personenbezogene Daten werden geteilt: Notizen, Kontakte (personenbezogen). Auftragsverarbeitung und Rechtsgrundlage sollten geklärt sein.');
    expect(stEn.warnings.find((w: any) => w.level === 'info').text).toBe('Personal data is shared: Notes, Contacts (personal data). Data processing and the legal basis should be clarified.');
    expect(stEs.warnings.find((w: any) => w.level === 'info').text).toBe('Se comparten datos personales: Notas, Contactos (datos personales). Conviene aclarar el encargo de tratamiento y la base jurídica.');
    expect(stEn.warnings.map((w: any) => w.level)).toEqual(st.warnings.map((w: any) => w.level));
    expect(stEn.types.map((x: any) => [x.key, x.active, x.items, x.dataset])).toEqual(st.types.map((x: any) => [x.key, x.active, x.items, x.dataset]));
    expect(stEn.audit).toEqual(st.audit);
    expect(stEs.access_control.hint).toBe(es[st.access_control.hint]);

    const set = (await k.at(k.A)('GET', '/api/cognee/admin/settings', undefined, ES)).data;
    expect(set.catalog.find((x: any) => x.key === 'notes')).toMatchObject({ label: 'Notas', warning: 'Las notas suelen contener datos personales.' });
    expect(set.types).toEqual((await k.at(k.A)('GET', '/api/cognee/admin/settings')).data.types);

    const hits = async (h?: Record<string, string>) => (await k.at(k.A)('GET', '/api/cognee/recall?q=Kuchen', undefined, h)).data;
    const note = (r: any) => r.results.find((x: any) => x.type === 'notes');
    expect(note(await hits())).toMatchObject({ title: 'Notiz zu Jürgen Müller', type_label: 'Notizen' });
    expect(note(await hits(EN))).toMatchObject({ title: 'Note on Jürgen Müller', type_label: 'Notes' });
    expect(note(await hits(ES))).toMatchObject({ title: 'Nota sobre Jürgen Müller', type_label: 'Notas' });

    const ov = (await k.admin('GET', '/api/agency/cognee/overview', undefined, EN)).data;
    expect(ov.labels).toMatchObject({ notes: 'Notes', wiki: 'Wiki & documents' });
    expect((await k.at(k.A)('GET', '/api/cognee/info', undefined, ES)).data.types.map((x: any) => x.label)).toContain('Notas');
  });

  it('translates the frames of hit titles and recall notes', () => {
    expect(dataText('Gespräch mit {v0} ({v1})', 'en', AI_SETTINGS_TEXTS)).toBe('Conversation with {v0} ({v1})');
    expect(dataText('Gemerkter Hinweis vom 2026-10-05', 'es', AI_SETTINGS_TEXTS)).toBe('Nota recordada del 2026-10-05');
    expect(dataText('Keine Treffer.', 'en', AI_SETTINGS_TEXTS)).toBe('No hits.');
    expect(dataText('3 Löschung(en) in Cognee sind noch nicht durch – sie werden automatisch wiederholt.', 'en', AI_SETTINGS_TEXTS)).toBe('3 deletion(s) in Cognee have not gone through yet – they are retried automatically.');
  });
});
