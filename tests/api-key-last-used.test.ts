import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers.js';

let t: Awaited<ReturnType<typeof startTestApp>>;
beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
});
afterAll(() => t.close());

const use = (key: string, path: string) => t.api.raw(path, { headers: { authorization: `Bearer ${key}` } });
const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000).toISOString();

describe('"last used" on API keys', () => {
  it('a sub-account key writes it at most once a minute', async () => {
    const k = (await t.api.post('/api/ai-tools/keys', { tool: 'codex', label: 'Laptop' })).data;
    const usedAt = () => t.app.db.get('SELECT last_used_at FROM api_keys WHERE id = ?', k.id).last_used_at as string | null;
    expect(usedAt()).toBeNull();
    expect((await use(k.key, '/api/contacts')).status).toBe(200);
    const first = usedAt();
    expect(first).toBeTruthy();
    // A second request right away changes nothing in the database.
    const before = t.app.db.changeToken();
    expect((await use(k.key, '/api/contacts')).status).toBe(200);
    expect(usedAt()).toBe(first);
    expect(t.app.db.changeToken()).toBe(before);
    // After a minute it moves on.
    t.app.db.run('UPDATE api_keys SET last_used_at = ? WHERE id = ?', minutesAgo(2), k.id);
    await use(k.key, '/api/contacts');
    expect(usedAt()! > minutesAgo(1)).toBe(true);
  });

  it('an agency key does the same', async () => {
    const k = (await t.api.post('/api/agency/api-keys', { name: 'Reporting' })).data;
    const usedAt = () => t.app.db.get('SELECT last_used_at FROM agency_api_keys WHERE id = ?', k.id).last_used_at as string | null;
    expect((await use(k.key, '/api/agency/overview')).status).toBe(200);
    const first = usedAt();
    expect(first).toBeTruthy();
    await use(k.key, '/api/agency/overview');
    expect(usedAt()).toBe(first);
    t.app.db.run('UPDATE agency_api_keys SET last_used_at = ? WHERE id = ?', minutesAgo(2), k.id);
    await use(k.key, '/api/agency/overview');
    expect(usedAt()! > minutesAgo(1)).toBe(true);
  });
});
