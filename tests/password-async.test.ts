import { afterEach, describe, expect, it } from 'vitest';
import { NO_PASSWORD, verifyPassword, verifyPasswordAsync } from '../server/core/util.js';
import { startTestApp } from './helpers.js';

let t: Awaited<ReturnType<typeof startTestApp>> | undefined;
afterEach(async () => {
  await t?.close();
  t = undefined;
});

describe('password hashing off the event loop', () => {
  it('two setup requests at once create exactly one admin', async () => {
    t = await startTestApp();
    const body = (email: string) => ({ email, password: 'geheim123', name: 'Chef', locationName: 'Testfirma' });
    const [a, b] = await Promise.all([t.api.post('/api/auth/setup', body('a@example.com')), t.api.post('/api/auth/setup', body('b@example.com'))]);
    expect([a.status, b.status].sort()).toEqual([200, 409]);
    expect(t.app.db.get('SELECT COUNT(*) AS n FROM users').n).toBe(1);
  });

  it('a client login created by the agency signs in with its password', async () => {
    t = await startTestApp();
    await t.setup();
    const r = await t.api.post('/api/agency/clients', { name: 'Bäckerei Korn', user: { email: 'korn@example.com', password: 'brot-1234', name: 'Korn' } });
    expect(r.status).toBe(200);
    t.api.clearCookie();
    expect((await t.api.post('/api/auth/login', { email: 'korn@example.com', password: 'brot-1234' })).status).toBe(200);
  });

  it('accounts without a password yet match no password at all', async () => {
    expect(verifyPassword('', NO_PASSWORD)).toBe(false);
    expect(verifyPassword('!', NO_PASSWORD)).toBe(false);
    expect(await verifyPasswordAsync('', NO_PASSWORD)).toBe(false);
    expect(await verifyPasswordAsync('!', NO_PASSWORD)).toBe(false);
  });
});
