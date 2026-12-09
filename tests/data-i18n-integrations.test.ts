import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers';
import { dataText } from '../server/i18n/data';
import { INTEGRATIONS_KEYS, INTEGRATIONS_TEXTS } from '../server/i18n/data/integrations';
import { CATALOG, CATEGORIES } from '../server/services/integrations-catalog';

/** Product names, key formats and addresses: the same in every language. */
const looksGerman = (s: string) => /[äöüßÄÖÜ]|\b(und|oder|mit|für|nicht|noch|kein|keine|der|die|das|den|dem|ein|eine|unter|über|aus|bei|zum|zur|nach|wird|werden)\b/.test(s);

describe('apps and integrations in English and Spanish', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
  });
  afterAll(() => t.close());

  it('lists every German text once', () => {
    expect(new Set(INTEGRATIONS_KEYS).size).toBe(INTEGRATIONS_KEYS.length);
  });

  it('has every category, entry and connector text', () => {
    const app = t.app as any;
    const texts: string[] = [...CATEGORIES];
    for (const e of [...CATALOG, ...(app.services.catalogExtra ?? []).map((x: any) => x.entry)]) texts.push(e.name, e.category, e.description, e.credentials, ...(e.guide ?? []));
    for (const d of app.services.connectors ?? []) {
      texts.push(d.name, d.category, d.description, d.credentials, ...(d.guide ?? []), ...(d.steps ?? []));
      for (const f of d.fields) texts.push(f.label, f.help ?? '', f.placeholder ?? '');
    }
    const german = [...new Set(texts.filter((s) => s && !(s in INTEGRATIONS_TEXTS.en)))].filter(looksGerman);
    expect(german).toEqual([]);
    for (const c of CATEGORIES.filter((c) => c !== 'Marketing')) {
      expect(INTEGRATIONS_TEXTS.en[c], c).toBeTruthy();
      expect(INTEGRATIONS_TEXTS.es[c], c).toBeTruthy();
    }
  });

  it('translates the status lines the probes build', () => {
    const cases: [string, string, string][] = [
      ['Fehlt: Twilio-Nummer, Weiterleitungsnummer (dein Handy)', 'Missing: Twilio number, forwarding number (your mobile)', 'Falta: número de Twilio, número de desvío (tu móvil)'],
      ['Fehlt: Account SID, Auth Token', 'Missing: Account SID, Auth Token', 'Falta: Account SID, Auth Token'],
      ['Acme GmbH · Testmodus · Webhook-Secret fehlt', 'Acme GmbH · Test mode · Webhook secret missing', 'Acme GmbH · Modo de prueba · Falta el secreto del webhook'],
      ['WhatsApp, Instagram · App-Secret fehlt (Webhooks)', 'WhatsApp, Instagram · App secret missing (webhooks)', 'WhatsApp, Instagram · Falta el secreto de la app (webhooks)'],
      ['1 Kalender verbunden (Google)', '1 calendar connected (Google)', '1 calendario conectado (Google)'],
      ['3 Kalender verbunden (Google, Microsoft)', '3 calendars connected (Google, Microsoft)', '3 calendarios conectados (Google, Microsoft)'],
      ['Schlüssel sk-ant-…a1b2 · Assistent an', 'Key sk-ant-…a1b2 · Assistant on', 'Clave sk-ant-…a1b2 · Asistente activado'],
      ['2 aktive Auslöser über Zapier', '2 active triggers via Zapier', '2 disparadores activos a través de Zapier'],
      ['1 aktives Abo, 2 Fehlzustellungen (7 Tage)', '1 active subscription, 2 failed deliveries (7 days)', '1 suscripción activa, entregas fallidas: 2 (7 días)'],
      ['3 aktive Abos, 1 deaktiviert, 4 Fehlzustellungen (7 Tage)', '3 active subscriptions, 1 disabled, 4 failed deliveries (7 days)', '3 suscripciones activas, desactivadas: 1, entregas fallidas: 4 (7 días)'],
      ['2 von 5 Sub-Accounts eingerichtet, 1 unvollständig', '2 of 5 sub-accounts set up, 1 incomplete', '2 de 5 subcuentas configuradas, incompletas: 1'],
      ['Postiz verbunden · 0 von 1 Sub-Account eingerichtet', 'Postiz connected · 0 of 1 sub-account set up', 'Postiz conectado · 0 de 1 subcuenta configurada'],
      ['4 Rechnungen verknüpft', '4 invoices linked', '4 facturas vinculadas'],
      ['eigener Schlüssel · Standard: OpenAI gpt-5', 'Own key · Default: OpenAI gpt-5', 'Clave propia · Predeterminado: OpenAI gpt-5'],
      ['2 verbunden: hubspot, slack', '2 connected: hubspot, slack', '2 conectadas: hubspot, slack'],
      ['1 Server mit 1 Werkzeugen', '1 server with 1 tool', '1 servidor con 1 herramienta'],
      ['3 Server mit 12 Werkzeugen', '3 servers with 12 tools', '3 servidores con 12 herramientas'],
      ['2 Postfächer (Gmail, Outlook)', '2 mailboxes (Gmail, Outlook)', '2 buzones (Gmail, Outlook)'],
      ['Verbunden als bot in Acme', 'Connected as bot in Acme', 'Conectado como bot en Acme'],
      ['Leer = 2026-04.', 'Empty = 2026-04.', 'Vacío = 2026-04.'],
    ];
    for (const [de, en, es] of cases) {
      expect(dataText(de, 'en', INTEGRATIONS_TEXTS), de).toBe(en);
      expect(dataText(de, 'es', INTEGRATIONS_TEXTS), de).toBe(es);
    }
  });

  for (const path of ['/api/integrations/catalog', '/api/agency/integrations/catalog']) {
    it(`sends ${path} in the language of the web app and German to everyone else`, async () => {
      const de = (await t.api.get(path)).data;
      expect((await t.api.get(path, { 'x-pghl-lang': 'de' })).data).toEqual(de);
      expect(de.categories).toContain('Produktivität');
      for (const [lang, productivity] of [
        ['en', 'Productivity'],
        ['es', 'Productividad'],
      ] as const) {
        const xx = (await t.api.get(path, { 'x-pghl-lang': lang })).data;
        expect(xx.scope).toBe(de.scope);
        expect(xx.categories).toContain(productivity);
        expect(xx.categories).toHaveLength(de.categories.length);
        expect(xx.items.map((i: any) => [i.key, i.status, i.scope, i.setup, i.docs])).toEqual(de.items.map((i: any) => [i.key, i.status, i.scope, i.setup, i.docs]));
        // the web filters by category: an item keeps the place of its category in the list
        de.items.forEach((item: any, n: number) => {
          expect(xx.categories.indexOf(xx.items[n].category), item.key).toBe(de.categories.indexOf(item.category));
        });
        const german = xx.items.flatMap((i: any) => [i.name, i.category, i.description, i.credentials, i.detail, ...(i.guide ?? [])]).filter((s: string) => s && looksGerman(s));
        expect(german).toEqual([]);
      }
    });
  }

  it('translates the status lines of a fresh sub-account', async () => {
    const de = (await t.api.get('/api/integrations/catalog')).data.items;
    const en = (await t.api.get('/api/integrations/catalog', { 'x-pghl-lang': 'en' })).data.items;
    const es = (await t.api.get('/api/integrations/catalog', { 'x-pghl-lang': 'es' })).data.items;
    const detail = (list: any[], key: string) => list.find((i) => i.key === key)?.detail;
    expect(detail(de, 'stripe')).toBe('Kein Stripe-Schlüssel');
    expect(detail(en, 'stripe')).toBe('No Stripe key');
    expect(detail(es, 'stripe')).toBe('Sin clave de Stripe');
    expect(detail(de, 'zapier')).toBe('Bereit – Zapier mit einem API-Schlüssel verbinden');
    expect(detail(en, 'zapier')).toBe('Ready – connect Zapier with an API key');
    expect(detail(es, 'zapier')).toBe('Lista: conecta Zapier con una clave de API');
    expect(detail(de, 'email')).toBe('Nur Protokoll – E-Mails gehen nicht raus');
    expect(detail(en, 'email')).toBe('Log only – emails are not sent');
    expect(detail(es, 'email')).toBe('Solo registro: los correos no se envían');
  });

  it('sends the direct connections in the language of the web app', async () => {
    const de = (await t.api.get('/api/connectors')).data;
    const en = (await t.api.get('/api/connectors', { 'x-pghl-lang': 'en' })).data;
    const es = (await t.api.get('/api/connectors', { 'x-pghl-lang': 'es' })).data;
    expect((await t.api.get('/api/connectors', { 'x-pghl-lang': 'de' })).data).toEqual(de);
    const slack = (list: any[]) => list.find((c) => c.key === 'slack');
    expect(slack(de).description).toBe('Benachrichtigungen aus Workflows direkt in einen Slack-Kanal – ohne Composio, ohne Bot.');
    expect(slack(en).description).toBe('Notifications from workflows straight to a Slack channel – no Composio, no bot.');
    expect(slack(es).description).toBe('Notificaciones de los workflows directamente en un canal de Slack, sin Composio y sin bot.');
    expect(slack(en).fields[0].label).toBe('Incoming webhook URL');
    expect(slack(es).steps).toEqual(['Notificar a Slack/Discord']);
    for (const xx of [en, es]) {
      expect(xx.map((c: any) => [c.key, c.configured, c.fields.map((f: any) => f.key), c.values])).toEqual(de.map((c: any) => [c.key, c.configured, c.fields.map((f: any) => f.key), c.values]));
      const german = xx.flatMap((c: any) => [c.name, c.category, c.description, c.credentials, ...c.guide, ...c.steps, ...c.fields.flatMap((f: any) => [f.label, f.help, f.placeholder])]).filter((s: string) => s && looksGerman(s));
      expect(german).toEqual([]);
    }
  });
});
