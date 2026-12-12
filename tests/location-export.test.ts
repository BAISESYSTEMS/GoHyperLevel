import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { readZip } from '../server/services/acc-datev.js';
import { startTestApp } from './helpers.js';

let t: Awaited<ReturnType<typeof startTestApp>>;
let own = '';
let other = '';
beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
  own = t.api.location;
  await t.api.post('/api/contacts', { email: 'eigen@kunde.example', first_name: 'Eigene' });
  other = (await t.api.post('/api/agency/clients', { name: 'Andere Firma', user: { email: 'andere@firma.example', password: 'andere-1234', name: 'Andere' } })).data.location.id;
  t.api.setLocation(other);
  await t.api.post('/api/contacts', { email: 'fremd@kunde.example', first_name: 'Fremde' });
  t.api.setLocation(own);
  await t.api.post('/api/users', { email: 'mitglied@eigen.example', name: 'Mitglied', password: 'mitglied-1234', role: 'member', locations: [own], permissions: ['contacts'] });
});
afterAll(() => t.close());

const download = (id: string, cookie = t.api.cookie) => t.api.raw(`/api/locations/${id}/export`, { headers: { cookie, 'x-pghl': '1' } });

describe('export of one sub-account (agency, without cloud mode)', () => {
  it('is a ZIP with this sub-account’s rows and users only, and no secrets', async () => {
    const r = await download(own);
    expect(r.status).toBe(200);
    expect(r.headers.get('content-type')).toBe('application/zip');
    expect(r.headers.get('content-disposition')).toMatch(/^attachment; filename="export-/);
    const files = readZip(Buffer.from(await r.arrayBuffer()));
    expect(files.has('manifest.json')).toBe(true);
    expect(files.has('LIESMICH.txt')).toBe(true);
    const contacts = JSON.parse(files.get('daten/contacts.json')!.toString('utf8')) as { email: string }[];
    expect(contacts.map((c) => c.email)).toContain('eigen@kunde.example');
    expect(files.get('csv/contacts.csv')!.toString('utf8')).toContain('eigen@kunde.example');
    const team = JSON.parse(files.get('daten/team.json')!.toString('utf8')) as { email: string }[];
    expect(team.map((u) => u.email)).toEqual(['mitglied@eigen.example']);
    const all = [...files.values()].map((b) => b.toString('utf8')).join('\n');
    expect(all).not.toContain('fremd@kunde.example');
    expect(all).not.toContain('andere@firma.example');
    expect(all).not.toMatch(/password_hash|scrypt\$/);
  });

  it('the other sub-account exports its own data', async () => {
    const files = readZip(Buffer.from(await (await download(other)).arrayBuffer()));
    const contacts = JSON.parse(files.get('daten/contacts.json')!.toString('utf8')) as { email: string }[];
    expect(contacts.map((c) => c.email)).toEqual(['fremd@kunde.example']);
  });

  it('only admins may export, and an unknown sub-account is a 404', async () => {
    expect((await download('gibt-es-nicht')).status).toBe(404);
    const admin = t.api.cookie;
    t.api.clearCookie();
    expect((await t.api.post('/api/auth/login', { email: 'mitglied@eigen.example', password: 'mitglied-1234' })).status).toBe(200);
    expect((await download(own)).status).toBe(403);
    expect((await download(own, '')).status).toBe(401);
    t.api.clearCookie();
    expect(admin).toBeTruthy();
  });

  it('lands in the audit log', async () => {
    const rows = t.app.db.all<{ action: string }>("SELECT action FROM audit_log WHERE action LIKE 'export:%locations%'");
    expect(rows.length).toBeGreaterThan(0);
  });
});
