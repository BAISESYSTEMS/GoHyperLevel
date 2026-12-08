import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers.js';

let t: Awaited<ReturnType<typeof startTestApp>>;
beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
});
afterAll(() => t.close());

const counts = async () => Object.fromEntries(((await t.api.get('/api/tags')).data as { name: string; count: number }[]).map((x) => [x.name, x.count]));

describe('GET /api/tags counts', () => {
  it('counts every tag in one pass, unused tags as 0, other sub-accounts not at all', async () => {
    await t.api.post('/api/contacts', { email: 'a@example.com', tags: ['kunde', 'vip'] });
    await t.api.post('/api/contacts', { email: 'b@example.com', tags: ['kunde'] });
    await t.api.post('/api/contacts', { email: 'c@example.com', tags: [] });
    await t.api.post('/api/tags', { name: 'leer' });
    // Same tag name in another sub-account must not count here.
    const own = t.api.location;
    const other = (await t.api.post('/api/agency/clients', { name: 'Andere Firma' })).data.location.id;
    t.api.setLocation(other);
    await t.api.post('/api/contacts', { email: 'x@example.com', tags: ['kunde'] });
    t.api.setLocation(own);

    expect(await counts()).toMatchObject({ kunde: 2, vip: 1, leer: 0 });
    const names = ((await t.api.get('/api/tags')).data as { name: string }[]).map((x) => x.name);
    expect(names).toEqual([...names].sort());
  });

  it('shows a change right away, not the cached numbers', async () => {
    expect((await counts()).vip).toBe(1);
    await t.api.post('/api/contacts', { email: 'd@example.com', tags: ['vip'] });
    expect((await counts()).vip).toBe(2);
  });
});
