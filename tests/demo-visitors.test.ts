import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { loadConfig } from '../server/config.js';
import { runInApp } from '../server/core/current-app.js';
import { render } from '../server/core/template.js';
import { DEMO_OUTSIDE_NOTE, DEMO_PAGE_NOTE } from '../server/modules/demo.js';
import { VISITOR_COOKIE, type DemoVisitors } from '../server/services/demo-visitors.js';
import { uninstallOutboundGuard } from '../server/services/outbound-guard.js';
import { pinClock, startTestApp, unpinClock } from './helpers.js';

const MIN = 60_000;
const seeded = async (t: Awaited<ReturnType<typeof startTestApp>>) => {
  for (let i = 0; i < 1800 && !(t.app.services.demo.visitors as DemoVisitors).ready(); i++) await new Promise((r) => setTimeout(r, 50));
};

/** A browser of its own: keeps every cookie it is given. */
function browser(base: string) {
  const jar = new Map<string, string>();
  let locationId = '';
  const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const r = await fetch(base + path, {
      method,
      redirect: 'manual',
      headers: { 'content-type': 'application/json', 'x-pghl': '1', cookie: [...jar].map(([k, v]) => `${k}=${v}`).join('; '), ...(locationId ? { 'x-location-id': locationId } : {}), ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    for (const c of r.headers.getSetCookie()) {
      const [k, v] = c.split(';')[0].split('=');
      if (/Max-Age=0/i.test(c)) jar.delete(k);
      else jar.set(k, v);
    }
    const data: any = (r.headers.get('content-type') ?? '').includes('json') ? await r.json() : await r.text();
    return { status: r.status, data, location: r.headers.get('location') ?? '' };
  };
  return {
    jar,
    call,
    cookie: () => [...jar].map(([k, v]) => `${k}=${v}`).join('; '),
    /** Opens the demo like the link on the landing page and picks the first sub-account. */
    async enter(headers: Record<string, string> = {}) {
      expect((await call('GET', '/demo', undefined, headers)).location).toBe('/app');
      const me = (await call('GET', '/api/me')).data;
      locationId = me.locations[0].id;
      return me;
    },
  };
}

describe('demo mode: one demo per visitor (PGHL_DEMO_VISITORS)', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  let visitors: DemoVisitors;
  const folder = () => readdirSync(join(t.app.config.dataDir, 'demo-visitors')).filter((f) => f !== 'start');

  beforeAll(async () => {
    t = await startTestApp({ demoMode: true, demoVisitors: 4 });
    visitors = t.app.services.demo.visitors;
    // While the first seed runs nobody gets in, and nobody lands in the app the copies are made from.
    expect((await t.api.post('/api/demo/login')).status).toBe(503);
    await seeded(t);
  }, 120_000);
  afterAll(async () => {
    unpinClock();
    await t.close();
    uninstallOutboundGuard();
  });

  it('is on by default and can be turned off', () => {
    const dir = mkdtempSync(join(tmpdir(), 'pghl-conf-'));
    const of = (v?: string) => loadConfig({ PGHL_DATA_DIR: dir, ...(v === undefined ? {} : { PGHL_DEMO_VISITORS: v }) }).demoVisitors;
    expect([of(), of('0'), of('35'), of('viele'), of('-3'), of('9999')]).toEqual([20, 0, 35, 0, 0, 200]);
    rmSync(dir, { recursive: true, force: true });
  });

  it('keeps what a visitor changes away from everybody else', async () => {
    const a = browser(t.base);
    const b = browser(t.base);
    const me = await a.enter();
    await b.enter();
    expect(me.user.email).toBe('demo@example.com');
    expect(visitors.count).toBe(2);

    // The language and the look …
    expect((await a.call('PUT', '/api/me/language', { lang: 'ar' })).data).toEqual({ lang: 'ar' });
    expect((await a.call('PATCH', '/api/appearance', { mode: 'dark' })).data.prefs.mode).toBe('dark');
    expect((await a.call('GET', '/api/me')).data.user.lang).toBe('ar');
    expect((await b.call('GET', '/api/me')).data.user.lang).toBeNull();
    expect((await b.call('GET', '/api/appearance')).data.prefs.mode).toBeUndefined();

    // … the sub-account's settings and the data.
    expect((await a.call('PATCH', '/api/location', { name: 'Von A umbenannt' })).status).toBe(200);
    expect((await b.call('GET', '/api/me')).data.locations.map((l: any) => l.name)).not.toContain('Von A umbenannt');
    const made = (await a.call('POST', '/api/contacts', { first_name: 'Nur', last_name: 'Bei A' })).data.id;
    expect((await a.call('GET', `/api/contacts/${made}`)).status).toBe(200);
    expect((await b.call('GET', `/api/contacts/${made}`)).status).toBe(404);
    const shared = t.app.db.get('SELECT id FROM contacts WHERE location_id = ? LIMIT 1', me.locations[0].id)!.id;
    expect((await a.call('DELETE', `/api/contacts/${shared}`)).status).toBe(200);
    expect((await b.call('GET', `/api/contacts/${shared}`)).status).toBe(200);

    // The app the copies are made from has seen none of it, and a new visitor starts fresh.
    expect(t.app.db.get('SELECT lang FROM users WHERE email = ?', 'demo@example.com')!.lang).toBeNull();
    expect(t.app.db.get('SELECT COUNT(*) n FROM sessions')!.n).toBe(0);
    const c = browser(t.base);
    expect((await c.enter()).user.lang).toBeNull();
    // The second tab of a visitor stays in the same copy.
    await a.call('GET', '/demo');
    expect((await a.call('GET', '/api/me')).data.user.lang).toBe('ar');
    expect(visitors.count).toBe(3);
  });

  it('keeps the demo rules in a copy: locked settings, public pages only for the visitor who has them', async () => {
    const a = browser(t.base);
    await a.enter();
    expect((await a.call('POST', '/api/me/password', { current: 'demo1234', next: 'gekapert123' })).status).toBe(403);
    expect((await a.call('PUT', '/api/stripe', { secret_key: 'sk_test_x' })).status).toBe(403);
    const site = (await a.call('GET', '/api/funnels')).data[0];
    const path = new URL(site.url).pathname;
    expect((await a.call('GET', path)).data).toContain(DEMO_PAGE_NOTE);
    const outside = await browser(t.base).call('GET', path);
    expect(outside.status).toBe(403);
    expect(outside.data).toContain(DEMO_OUTSIDE_NOTE);
  });

  it('refuses the next visitor while every place is in use, then gives away the one nobody uses any more', async () => {
    expect(visitors.count).toBe(4);
    const late = browser(t.base);
    expect((await late.call('POST', '/api/demo/login')).status).toBe(503);
    expect((await late.call('GET', '/demo')).location).toBe('/');
    pinClock(new Date(Date.now() + 6 * MIN).toISOString());
    expect((await late.enter()).user.email).toBe('demo@example.com');
    expect(visitors.count).toBe(4);
    await new Promise((r) => setTimeout(r, 100));
    expect(folder()).toHaveLength(4);
  });

  it('throws a copy away when the visitor is done, also with live updates still open', async () => {
    unpinClock();
    await visitors.closeAll();
    expect(folder()).toEqual([]);
    const stays = browser(t.base);
    const leaves = browser(t.base);
    const forgets = browser(t.base);
    for (const b of [stays, leaves, forgets]) await b.enter();
    const loc = (await forgets.call('GET', '/api/me')).data.locations[0].id;
    const streams = await Promise.all(['/api/presence/stream', '/api/inbox/stream', '/api/team-chat/stream'].map((p) => fetch(`${t.base}${p}?locationId=${loc}&client=abcdef123456&clientId=abcdef123456`, { headers: { cookie: forgets.cookie() } })));
    expect(streams.map((s) => s.status)).toEqual([200, 200, 200]);

    // A tab asks for dozens of things; fewer than three requests is a link preview, gone after two minutes.
    for (let i = 0; i < 3; i++) await stays.call('GET', '/api/me');
    expect((await leaves.call('POST', '/api/auth/logout')).status).toBe(200);
    await visitors.tick(Date.now() + 3 * MIN);
    expect(visitors.count).toBe(2);

    pinClock(new Date(Date.now() + 29 * MIN).toISOString());
    expect((await stays.call('GET', '/api/me')).status).toBe(200);
    await visitors.tick(Date.now() + 2 * MIN);
    unpinClock();
    expect(visitors.count).toBe(1);
    expect(folder()).toHaveLength(1);
    // The open streams ended with the copy; its login is gone, and coming back means a fresh copy.
    await Promise.all(streams.map((s) => s.text().catch(() => '')));
    expect((await forgets.call('GET', '/api/me')).status).toBe(401);
    await forgets.enter();
    expect((await stays.call('GET', '/api/me')).status).toBe(200);
  });

  it('gives a copy to whoever types the demo login, and to nobody with a wrong password', async () => {
    await visitors.closeAll();
    const b = browser(t.base);
    expect((await b.call('POST', '/api/auth/login', { email: 'demo@example.com', password: 'falsch123' })).status).toBe(401);
    expect(visitors.count).toBe(0);
    expect((await b.call('POST', '/api/auth/login', { email: 'Demo@example.com', password: 'demo1234' })).status).toBe(200);
    expect((await b.call('GET', '/api/me')).data.user.email).toBe('demo@example.com');
    expect(b.jar.has(VISITOR_COOKIE)).toBe(true);
    expect(t.app.db.get('SELECT COUNT(*) n FROM sessions')!.n).toBe(0);
  });

  it('leads AI apps and the phone app, which have no cookie, to the copy of the visitor who connected them', async () => {
    const a = browser(t.base);
    const b = browser(t.base);
    const me = await a.enter();
    await b.enter();
    const made = (await a.call('POST', '/api/contacts', { first_name: 'Zebulon', last_name: 'Nurbeia' })).data.id;

    const app = browser(t.base); // the AI app: no cookies of the visitor
    const back = 'https://chatgpt.com/connector_platform_oauth_redirect';
    const client = (await app.call('POST', '/oauth/register', { client_name: 'ChatGPT', redirect_uris: [back], token_endpoint_auth_method: 'none' })).data;
    const verifier = 'v'.repeat(64);
    const challenge = createHash('sha256').update(verifier).digest('base64url');
    const auth = await a.call('GET', `/oauth/authorize?${new URLSearchParams({ response_type: 'code', client_id: client.client_id, redirect_uri: back, code_challenge: challenge, code_challenge_method: 'S256' })}`);
    const reqId = new URL(auth.location, 'http://x').searchParams.get('request');
    const ok = await a.call('POST', `/api/mcp-oauth/requests/${reqId}/approve`, { target: me.locations[0].id });
    const code = new URL(ok.data.redirect).searchParams.get('code');
    const tok = (await app.call('POST', '/oauth/token', { grant_type: 'authorization_code', code, redirect_uri: back, client_id: client.client_id, code_verifier: verifier })).data;
    expect(tok.access_token).toBeTruthy();
    const call = async (access: string) =>
      app.call('POST', '/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'ghl_search_contacts', arguments: { location_id: me.locations[0].id, query: 'Zebulon' } } }, { authorization: `Bearer ${access}`, accept: 'application/json, text/event-stream' });
    expect(JSON.stringify((await call(tok.access_token)).data)).toContain(made);
    const again = (await app.call('POST', '/oauth/token', { grant_type: 'refresh_token', refresh_token: tok.refresh_token, client_id: client.client_id })).data;
    expect((await call(again.access_token)).status).toBe(200);
    expect((await call('pghlo_unbekannt')).status).toBe(401);

    const phone = (await a.call('POST', '/api/mobile/pair', { device_name: 'Handy' })).data.token;
    const inPhone = (tokn: string) => app.call('GET', '/api/mobile/me', undefined, { authorization: `Bearer ${tokn}` });
    expect((await inPhone(phone)).status).toBe(200);
    expect((await inPhone(`${phone}x`)).status).toBe(401);
  });

  it('never fills a placeholder from another visitor’s copy (the ids are the same in each)', async () => {
    await visitors.closeAll();
    const a = browser(t.base);
    const b = browser(t.base);
    const loc = (await a.enter()).locations[0].id;
    await b.enter();
    expect((await a.call('POST', '/api/custom-values', { name: 'Geheim A', value: 'gehört A' })).status).toBe(200);
    const [appA, appB] = [...(visitors as any).visitors.values()].map((v: any) => v.instance.app);
    const text = '[{{custom_values.geheim_a|leer}}]';
    expect(runInApp(appA, () => render(text, { contact: { location_id: loc } }))).toBe('[gehört A]');
    expect(runInApp(appB, () => render(text, { contact: { location_id: loc } }))).toBe('[leer]');
    expect(render(text, { location: appB.location(loc) })).toBe('[leer]');
  });

  it('opens in the language a link names, also for a visitor who chose another one before', async () => {
    const b = browser(t.base);
    const lang = async () => (await b.call('GET', '/api/me')).data.user.lang;
    expect((await b.call('GET', '/demo?lang=en&next=/app/calendars', undefined, { 'accept-language': 'de' })).location).toBe('/app/calendars');
    expect(await lang()).toBe('en');
    await b.call('PUT', '/api/me/language', { lang: 'ar' });
    await b.call('GET', '/demo');
    expect(await lang()).toBe('ar');
    await b.call('GET', '/demo?lang=xx');
    expect(await lang()).toBe('ar');
    await b.call('GET', '/demo?lang=en');
    expect(await lang()).toBe('en');
    expect(t.app.db.get('SELECT lang FROM users WHERE email = ?', 'demo@example.com')!.lang).toBeNull();
  });

  it('starts in the language of the browser, and in English when the app does not have it', async () => {
    const lang = async (accept: string) => {
      const b = browser(t.base);
      const signIn = (await b.call('GET', '/api/language', undefined, { 'accept-language': accept })).data.lang;
      const app = (await b.enter({ 'accept-language': accept })).user.lang;
      await b.call('POST', '/api/auth/logout');
      visitors.tick(Date.now() + 3 * 60_000);
      return [signIn, app];
    };
    // null = the app follows the browser itself
    expect(await lang('fr-CA,fr;q=0.9')).toEqual(['fr', null]);
    expect(await lang('de')).toEqual(['de', null]);
    expect(await lang('is-IS,is;q=0.9')).toEqual(['en', 'en']);
  });

  it('lets visitors finish while the demo is reset; the next one starts from the new data', { timeout: 60_000 }, async () => {
    await visitors.closeAll();
    const a = browser(t.base);
    await a.enter();
    await a.call('PUT', '/api/me/language', { lang: 'fr' });
    const old = t.app.db.get('SELECT id FROM users WHERE email = ?', 'demo@example.com')!.id;
    const reset = t.app.services.demo.reset('zurückgesetzt');
    // During the reset the previous snapshot still serves new visitors.
    expect((await browser(t.base).enter()).user.id).toBe(old);
    await reset;
    expect((await a.call('GET', '/api/me')).data.user).toMatchObject({ id: old, lang: 'fr' });
    expect((await browser(t.base).enter()).user.id).not.toBe(old);
  });
});

describe('demo mode: from one shared demo to one per visitor', () => {
  it('seeds an instance again that visitors shared until now', { timeout: 120_000 }, async () => {
    const dataDir = mkdtempSync(join(tmpdir(), 'pghl-shared-'));
    const where = { demoMode: true, dataDir, dbFile: join(dataDir, 'pghl.db') };
    const before = await startTestApp(where);
    for (let i = 0; i < 1800 && !(await before.api.get('/api/version')).data.demo?.last_reset; i++) await new Promise((r) => setTimeout(r, 50));
    expect((await before.api.post('/api/demo/login')).status).toBe(200);
    await before.api.put('/api/me/language', { lang: 'ar' });
    await before.close();
    expect(existsSync(join(dataDir, 'demo-visitors'))).toBe(false);

    const after = await startTestApp({ ...where, demoVisitors: 2 });
    await seeded(after);
    expect((await browser(after.base).enter()).user.lang).toBeNull();
    await after.close();
    uninstallOutboundGuard();
    // Nothing of a visitor stays behind.
    expect(readdirSync(join(dataDir, 'demo-visitors'))).toEqual(['start']);
    rmSync(dataDir, { recursive: true, force: true });
  });
});
