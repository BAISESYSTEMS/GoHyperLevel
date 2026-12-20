import { mkdtempSync, rmSync } from 'node:fs';
import type { IncomingMessage } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadConfig } from '../server/config.js';
import { clientIp, trustedProxies } from '../server/core/client-ip.js';
import { startTestApp } from './helpers.js';

/** Whose X-Forwarded-For counts (server/core/client-ip.ts): only a trusted proxy's, never the visitor's own. */
const req = (peer: string | undefined, xff?: string) =>
  ({ socket: { remoteAddress: peer }, headers: xff === undefined ? {} : { 'x-forwarded-for': xff } }) as unknown as IncomingMessage;
const ask = (peer: string | undefined, xff?: string, o: { hops?: number; list?: string[]; behindProxy?: boolean } = {}) =>
  clientIp(req(peer, xff), { behindProxy: o.behindProxy ?? true, hops: o.hops, trusted: trustedProxies(o.list) });

describe('the visitor address behind a proxy', () => {
  afterEach(() => vi.restoreAllMocks());

  it('ignores the header of a connection that is no trusted proxy', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    for (const xff of ['127.0.0.1', '203.0.113.1', '10.0.0.1, 203.0.113.2']) {
      expect(ask('198.51.100.7', xff)).toBe('198.51.100.7');
      expect(ask('::ffff:198.51.100.7', xff)).toBe('198.51.100.7');
      expect(ask('2001:db8::7', xff)).toBe('2001:db8::7');
    }
    // Says so once (a proxy with a public address needs PGHL_TRUSTED_PROXIES), not on every request.
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it.each(['127.0.0.1', '::1', '::ffff:127.0.0.1', '172.17.0.1', '::ffff:172.17.0.1', '::ffff:ac11:1', '10.0.3.4', '192.168.1.2', '100.64.0.3', 'fd00::2', 'fe80::1%eth0'])(
    'trusts a proxy on the same host or in a private network: %s',
    (peer) => expect(ask(peer, '203.0.113.9')).toBe('203.0.113.9'),
  );

  it.each(['172.15.0.1', '172.32.0.1', '100.128.0.1', '11.0.0.1', '2001:db8::1', '::ffff:8.8.8.8'])('does not take a public address for a private one: %s', (peer) => { // oss-check: allow (addresses just outside the private ranges)
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    expect(ask(peer, '203.0.113.9')).not.toBe('203.0.113.9');
  });

  it('takes the entry our own proxies added, also in a chain', () => {
    expect(ask('172.17.0.1', '1.1.1.1, 203.0.113.9')).toBe('203.0.113.9');
    expect(ask('172.17.0.1', '1.1.1.1, 203.0.113.9, 198.51.100.20', { hops: 2 })).toBe('203.0.113.9');
    expect(ask('172.17.0.1', '203.0.113.9', { hops: 2 })).toBe('203.0.113.9');
    expect(ask('172.17.0.1')).toBe('172.17.0.1');
  });

  it('reads the spellings proxies use and falls back to the connection for anything else', () => {
    expect(ask('10.0.0.2', '203.0.113.9:51234')).toBe('203.0.113.9');
    expect(ask('10.0.0.2', '[2001:db8::9]:443')).toBe('2001:db8::9');
    expect(ask('10.0.0.2', '::ffff:203.0.113.9')).toBe('203.0.113.9');
    for (const bad of ['unknown', '_hidden', '999.1.1.1', 'x'.repeat(5000)]) expect(ask('10.0.0.2', bad)).toBe('10.0.0.2');
  });

  it('a header never turns another machine into this server (loopback has no limits)', () => {
    for (const me of ['127.0.0.1', '127.9.9.9', '::1', '::ffff:127.0.0.1', '::ffff:7f00:1']) expect(ask('172.17.0.1', me)).toBe('172.17.0.1');
    expect(ask('127.0.0.1', '127.0.0.1')).toBe('127.0.0.1');
  });

  it('without a proxy, or once the connection is gone, the header means nothing', () => {
    expect(ask('127.0.0.1', '203.0.113.9', { behindProxy: false })).toBe('127.0.0.1');
    expect(ask(undefined, '203.0.113.9')).toBe('');
  });
});

describe('PGHL_TRUSTED_PROXIES', () => {
  afterEach(() => vi.restoreAllMocks());

  it('replaces the default with addresses and networks', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const list = ['198.51.100.7', '2001:db8:1::/48', '::ffff:192.0.2.1'];
    for (const peer of ['198.51.100.7', '::ffff:198.51.100.7', '2001:db8:1::5', '192.0.2.1']) expect(ask(peer, '203.0.113.9', { list })).toBe('203.0.113.9');
    for (const peer of ['198.51.100.8', '2001:db8:2::5', '172.17.0.1']) expect(ask(peer, '203.0.113.9', { list })).toBe(peer);
  });

  it('refuses typos instead of guessing', () => {
    for (const bad of ['proxy', '10.0.0.0/33', '10.0.0.0/', '10.0.0.0/8/8', '10.0.0.0/x', '::1/129', '::ffff:10.0.0.0/104', '10.0.0']) expect(() => trustedProxies([bad]), bad).toThrow(/PGHL_TRUSTED_PROXIES/);
  });

  it('is read from the environment, separated by commas or spaces', () => {
    const dir = mkdtempSync(join(tmpdir(), 'pghl-cfg-'));
    expect(loadConfig({ PGHL_DATA_DIR: dir }).trustedProxies).toEqual([]);
    expect(loadConfig({ PGHL_DATA_DIR: dir, PGHL_TRUSTED_PROXIES: '10.0.0.5, 192.0.2.0/24  ::1' }).trustedProxies).toEqual(['10.0.0.5', '192.0.2.0/24', '::1']);
    rmSync(dir, { recursive: true, force: true });
  });
});

describe('login lockout', () => {
  afterEach(() => vi.restoreAllMocks());
  const tries = async (trusted?: string[]) => {
    const t = await startTestApp({ behindProxy: true, trustedProxies: trusted });
    try {
      const codes: number[] = [];
      for (let i = 0; i < 6; i++) codes.push((await t.api.post('/api/auth/login', { email: `wer-${i}@example.com`, password: 'falsch' }, { 'x-forwarded-for': `203.0.113.${i + 1}` })).status);
      return codes;
    } finally {
      await t.close();
    }
  };

  it('holds when a client that is no trusted proxy makes up a new address for every try', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    expect(await tries(['10.0.0.0/8'])).toEqual([401, 401, 401, 401, 401, 429]);
  });

  it('counts parallel tries from one address, each of them', async () => {
    const t = await startTestApp({ behindProxy: true });
    const login = (i: number) => t.api.post('/api/auth/login', { email: `wer-${i}@example.com`, password: 'falsch' }, { 'x-forwarded-for': '203.0.113.50' });
    expect((await Promise.all([0, 1, 2, 3, 4].map(login))).map((r) => r.status)).toEqual([401, 401, 401, 401, 401]);
    expect((await login(5)).status).toBe(429);
    await t.close();
  });

  it('counts visitors behind the trusted proxy separately', async () => {
    expect(await tries()).toEqual([401, 401, 401, 401, 401, 401]);
  });
});
