import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startTestApp } from './helpers.js';

// One login per AI agent: a sub-account key bound to a team user gets that user's areas, not the whole sub-account.
describe('API keys bound to a team user', () => {
  let t: Awaited<ReturnType<typeof startTestApp>>;
  let agentId = '';
  const bearer = (key: string) => ({ authorization: `Bearer ${key}` });

  beforeAll(async () => {
    t = await startTestApp();
    await t.setup();
    const u = await t.api.post('/api/users', { email: 'grok@agents.test', password: 'agent12345', name: 'GrokBot', locations: [t.api.location], permissions: ['contacts'] });
    expect(u.status).toBe(200);
    agentId = u.data.id;
  });
  afterAll(() => t.close());

  it('acts with the user’s areas and names the user in the audit log', async () => {
    const k = await t.api.post('/api/api-keys', { name: 'GrokBot', user_id: agentId });
    expect(k.status).toBe(200);
    expect(k.data.user_id).toBe(agentId);
    const h = bearer(k.data.key);
    expect((await t.api.get('/api/contacts', h)).status).toBe(200);
    const c = await t.api.post('/api/contacts', { first_name: 'Anna', email: 'anna@kunde.test' }, h);
    expect(c.status).toBe(200);
    expect((await t.api.get('/api/opportunities', h)).status).toBe(403);
    expect((await t.api.get('/api/invoices', h)).status).toBe(403);
    const list = (await t.api.get('/api/api-keys')).data;
    expect(list.find((x: any) => x.id === k.data.id)).toMatchObject({ user_id: agentId, user_name: 'GrokBot' });
    const row = t.app.db.get<{ actor: string; user_id: string }>(`SELECT actor, user_id FROM audit_log WHERE route = 'POST /api/contacts' ORDER BY at DESC`);
    expect(row).toMatchObject({ actor: 'GrokBot', user_id: agentId });
  });

  it('leaves unbound keys as before (whole sub-account)', async () => {
    const k = await t.api.post('/api/api-keys', { name: 'Skript' });
    expect(k.data.user_id).toBeNull();
    expect((await t.api.get('/api/opportunities', bearer(k.data.key))).status).toBe(200);
  });

  it('stops working when the user loses the sub-account or is deleted', async () => {
    const u = await t.api.post('/api/users', { email: 'codex@agents.test', password: 'agent12345', name: 'Codex', locations: [t.api.location], permissions: ['contacts'] });
    const k = await t.api.post('/api/api-keys', { name: 'Codex', user_id: u.data.id });
    const h = bearer(k.data.key);
    expect((await t.api.get('/api/contacts', h)).status).toBe(200);
    t.app.db.run(`UPDATE users SET locations = '[]' WHERE id = ?`, u.data.id);
    expect((await t.api.get('/api/contacts', h)).status).toBe(403);
    t.app.db.run('DELETE FROM users WHERE id = ?', u.data.id);
    expect((await t.api.get('/api/contacts', h)).status).toBe(401);
    expect((await t.api.get('/api/api-keys')).data.some((x: any) => x.id === k.data.id)).toBe(false);
  });

  it('refuses users without access and members handing out more than they have', async () => {
    const outsider = await t.api.post('/api/users', { email: 'fremd@agents.test', password: 'agent12345', name: 'Fremd', locations: [], permissions: ['contacts'] });
    expect((await t.api.post('/api/api-keys', { name: 'x', user_id: outsider.data.id })).status).toBe(400);
    expect((await t.api.post('/api/api-keys', { name: 'x', user_id: 'nope' })).status).toBe(400);
    // A member with only "contacts" + "settings" may not bind a key to a user who also has "opportunities".
    const wide = await t.api.post('/api/users', { email: 'wide@agents.test', password: 'agent12345', name: 'Wide', locations: [t.api.location], permissions: ['contacts', 'opportunities'] });
    await t.api.post('/api/users', { email: 'member@kunde.test', password: 'member12345', name: 'Mitglied', locations: [t.api.location], permissions: ['contacts', 'settings'] });
    const loc = t.api.location;
    t.api.clearCookie();
    expect((await t.api.post('/api/auth/login', { email: 'member@kunde.test', password: 'member12345' })).status).toBe(200);
    t.api.setLocation(loc);
    expect((await t.api.post('/api/api-keys', { name: 'x', user_id: wide.data.id })).status).toBe(403);
    expect((await t.api.post('/api/api-keys', { name: 'x', user_id: agentId })).status).toBe(200);
  });

  it('a member’s key never reaches beyond the member, also without a user_id', async () => {
    // still signed in as member@kunde.test (contacts, settings) from the test before
    const me = t.app.db.get<{ id: string }>('SELECT id FROM users WHERE email = ?', 'member@kunde.test')!.id;
    for (const [path, body] of [
      ['/api/api-keys', { name: 'x' }],
      ['/api/api-keys', { name: 'x', user_id: '  ' }],
      ['/api/api-keys', { name: 'x', user_id: null }],
      ['/api/ai-tools/keys', { tool: 'codex', label: 'x' }],
    ] as const) {
      const k = await t.api.post(path, body);
      expect(k.status, path).toBe(200);
      expect(k.data.user_id, path).toBe(me);
      const h = bearer(k.data.key);
      expect((await t.api.get('/api/contacts', h)).status).toBe(200);
      expect((await t.api.get('/api/opportunities', h)).status, path).toBe(403);
      expect((await t.api.get('/api/invoices', h)).status, path).toBe(403);
    }
  });

  it('"all areas" does not hand out HR, which has to be granted explicitly', async () => {
    const loc = t.api.location;
    const signIn = async (email: string, password: string) => {
      t.api.clearCookie();
      expect((await t.api.post('/api/auth/login', { email, password })).status).toBe(200);
      t.api.setLocation(loc);
    };
    await signIn('chef@example.com', 'geheim123');
    const hr = await t.api.post('/api/users', { email: 'hr@kunde.test', password: 'member12345', name: 'HR', locations: [loc], permissions: ['personal'] });
    await t.api.post('/api/users', { email: 'alle@kunde.test', password: 'member12345', name: 'Alle', locations: [loc], permissions: null });
    await signIn('alle@kunde.test', 'member12345');
    expect((await t.api.get('/api/hr/employees')).status).toBe(403);
    expect((await t.api.post('/api/api-keys', { name: 'x', user_id: hr.data.id })).status).toBe(403);
    const own = await t.api.post('/api/api-keys', { name: 'x' });
    expect((await t.api.get('/api/hr/employees', bearer(own.data.key))).status).toBe(403);
    expect((await t.api.get('/api/opportunities', bearer(own.data.key))).status).toBe(200);
  });

  it('webhooks and REST hooks only carry what the member may open', async () => {
    const loc = t.api.location;
    const signIn = async (email: string, password: string) => {
      t.api.clearCookie();
      expect((await t.api.post('/api/auth/login', { email, password })).status).toBe(200);
      t.api.setLocation(loc);
    };
    const target_url = 'https://example.invalid/in';
    await signIn('chef@example.com', 'geheim123');
    const all = await t.api.post('/api/hooks', { target_url, event: 'any' });
    const paid = await t.api.post('/api/hooks', { target_url, event: 'invoice.paid' });
    expect([all.status, paid.status]).toEqual([200, 200]);
    const log = (await t.api.post(`/api/hooks/${paid.data.id}/test`)).data;

    await signIn('member@kunde.test', 'member12345'); // contacts, settings
    for (const events of [undefined, ['contact.created'], ['invoice.paid']]) expect((await t.api.post('/api/webhooks', { url: target_url, events })).status).toBe(403);
    for (const event of ['any', 'invoice.paid', 'opportunity.won', 'message.inbound', 'appointment.booked']) {
      expect((await t.api.post('/api/hooks', { target_url, event })).status, event).toBe(403);
      expect((await t.api.get(`/api/hooks/triggers/${event}/sample`)).status, event).toBe(403);
    }
    expect((await t.api.get(`/api/hooks/deliveries/${log.id}`)).status).toBe(403);
    expect((await t.api.post(`/api/hooks/deliveries/${log.id}/retry`)).status).toBe(403);
    expect((await t.api.post(`/api/hooks/${paid.data.id}/test`)).status).toBe(403);
    expect((await t.api.patch(`/api/hooks/${all.data.id}`, { filters: { events: ['contact.created'] } })).status).toBe(403);
    expect((await t.api.patch(`/api/hooks/${paid.data.id}`, { status: 'paused' })).status).toBe(200);
    expect((await t.api.patch(`/api/hooks/${paid.data.id}`, { status: 'active' })).status).toBe(403);
    expect((await t.api.get('/api/hooks/search/opportunities?q=x')).status).toBe(403);
    expect((await t.api.get('/api/hooks/search/contacts?q=x')).status).toBe(200);
    const own = await t.api.post('/api/hooks', { target_url, event: 'contact.created' });
    expect(own.status).toBe(200);
    expect((await t.api.get('/api/hooks/triggers/contact.created/sample')).status).toBe(200);
    expect((await t.api.del(`/api/hooks/${own.data.id}`)).status).toBe(200);
  });

  it('absences (HR) are not part of "every event"', async () => {
    const loc = t.api.location;
    const signIn = async (email: string, password: string) => {
      t.api.clearCookie();
      expect((await t.api.post('/api/auth/login', { email, password })).status).toBe(200);
      t.api.setLocation(loc);
    };
    const target_url = 'https://example.invalid/hr';
    await signIn('alle@kunde.test', 'member12345'); // all areas, no HR
    expect((await t.api.post('/api/webhooks', { url: target_url })).status).toBe(200);
    expect((await t.api.post('/api/webhooks', { url: target_url, events: ['*', 'absence.requested'] })).status).toBe(403);
    const plain = await t.api.post('/api/hooks', { target_url, event: 'any' });
    expect(plain.status).toBe(200);
    expect((await t.api.post('/api/hooks', { target_url, event: 'any', events: ['absence.requested'] })).status).toBe(403);
    expect((await t.api.patch(`/api/hooks/${plain.data.id}`, { filters: { events: ['absence.requested'] } })).status).toBe(403);

    await signIn('chef@example.com', 'geheim123');
    expect((await t.api.post('/api/webhooks', { url: target_url, events: ['*', 'absence.requested'] })).status).toBe(200);
    const named = await t.api.post('/api/hooks', { target_url, event: 'any', events: ['absence.requested'] });
    expect(named.status).toBe(200);
    await t.app.events.emit(loc, 'absence.requested', { absenceId: 'ab1', type: 'sick' });
    await vi.waitFor(() => expect(t.app.db.get<{ n: number }>("SELECT COUNT(*) n FROM rest_hook_deliveries WHERE type = 'absence.requested'")!.n).toBe(1));
    const d = t.app.db.get<{ id: string; hook_id: string }>("SELECT id, hook_id FROM rest_hook_deliveries WHERE type = 'absence.requested'")!;
    expect(d.hook_id).toBe(named.data.id);
    expect(t.app.db.get<{ n: number }>("SELECT COUNT(*) n FROM rest_hook_samples WHERE payload LIKE '%absence.requested%'")!.n).toBe(0);
    // a sample stored by an older version is not handed out either
    t.app.db.run("INSERT INTO rest_hook_samples (location_id, event, event_id, payload, created_at) VALUES (?, 'any', 'evt_alt', ?, ?)", loc, JSON.stringify({ id: 'evt_alt', event: 'any', type: 'absence.requested', data: { type: 'sick' } }), '2099-01-01T00:00:00.000Z');
    await signIn('alle@kunde.test', 'member12345');
    expect((await t.api.get(`/api/hooks/deliveries/${d.id}`)).status).toBe(403);
    const samples = await t.api.get('/api/hooks/triggers/any/sample');
    expect(samples.status).toBe(200);
    expect(JSON.stringify(samples.data)).not.toContain('absence.');
  });

  it('tasks & projects are their own area: an agent plans along without seeing customers', async () => {
    // back to the owner (the test before signed in as a member)
    const loc = t.api.location;
    t.api.clearCookie();
    expect((await t.api.post('/api/auth/login', { email: 'chef@example.com', password: 'geheim123' })).status).toBe(200);
    t.api.setLocation(loc);
    const u = await t.api.post('/api/users', { email: 'planer@agents.test', password: 'agent12345', name: 'Planer', locations: [t.api.location], permissions: ['tasks', 'teamchat'] });
    const h = bearer((await t.api.post('/api/api-keys', { name: 'Planer', user_id: u.data.id })).data.key);
    const c = (await t.api.post('/api/contacts', { first_name: 'Familie', last_name: 'Kind', email: 'familie@kunde.test' })).data;
    const p = (await t.api.post('/api/pm/projects', { name: 'Planung' })).data;
    await t.api.post('/api/pm/tasks', { project_id: p.id, title: 'Buch drucken', contact_id: c.id });
    await t.api.post('/api/tasks', { title: 'Anrufen', contact_id: c.id });
    const pm = await t.api.get(`/api/pm/tasks?project_id=${p.id}`, h);
    expect(pm.status).toBe(200);
    const list = JSON.stringify(pm.data);
    expect(list).toContain('Buch drucken');
    expect(list).not.toContain('Familie');
    const simple = await t.api.get('/api/tasks', h);
    expect(simple.status).toBe(200);
    expect(JSON.stringify(simple.data)).not.toContain('familie@kunde.test');
    expect((await t.api.get('/api/contacts', h)).status).toBe(403);
    expect((await t.api.get(`/api/contacts/${c.id}`, h)).status).toBe(403);
    // the owner still sees the customer behind the task
    expect(JSON.stringify((await t.api.get(`/api/pm/tasks?project_id=${p.id}`)).data)).toContain('Familie');
  });

  it('read-only keys read but never write, also over MCP', async () => {
    const k = await t.api.post('/api/api-keys', { name: 'Leser', scope: 'read' });
    expect(k.data.scope).toBe('read');
    const h = bearer(k.data.key);
    expect((await t.api.get('/api/contacts', h)).status).toBe(200);
    expect((await t.api.post('/api/contacts', { first_name: 'Neu' }, h)).status).toBe(403);
    const mcp = async (name: string, args: Record<string, unknown>) => {
      const r = await t.api.raw('/mcp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', authorization: `Bearer ${k.data.key}` },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }),
      });
      return JSON.stringify(await r.json());
    };
    expect(await mcp('ghl_search_contacts', { location_id: t.api.location, query: 'Anna' })).toContain('Anna');
    const write = await mcp('ghl_upsert_contact', { location_id: t.api.location, first_name: 'Darf', email: 'darf@nicht.test' });
    expect(write).toContain('nur lesen');
    expect((await t.api.get('/api/contacts?q=darf')).data.contacts).toEqual([]);
  });
});
