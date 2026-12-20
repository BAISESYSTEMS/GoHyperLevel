import { describe, expect, it } from 'vitest';
import { trimHits, trimMap } from '../server/core/limits.js';
import { limiter } from '../server/services/creator-kit.js';
import { RateLimiter } from '../server/services/inbound-webhooks.js';

/** Full rate-limit maps (server/core/limits.ts): old and low counters go, whoever is blocked stays blocked. */
describe('full rate-limit maps', () => {
  it('does nothing below the limit', () => {
    const m = new Map([['a', [1]], ['b', [2]]]);
    trimHits(m, 2, 1000, 5000);
    expect(m.size).toBe(2);
  });

  it('drops expired entries first, then the lowest counters, the oldest first', () => {
    const now = 1_000_000;
    const m = new Map<string, number[]>([['blocked', [now - 900, now - 800, now - 700]], ['old', [now - 5000, now - 4000, now - 3000, now - 2000]]]);
    for (let i = 0; i < 99; i++) m.set(`x${i}`, [now - 10]);
    trimHits(m, 100, 1000, now);
    expect(m.size).toBe(90);
    expect(m.has('old')).toBe(false);
    expect(m.get('blocked')).toHaveLength(3);
    expect(m.has('x0')).toBe(false);
    expect(m.has('x98')).toBe(true);
  });

  it('reads all counter shapes', () => {
    const at = new Map([['a', { n: 9, at: 0 }], ['b', { n: 1, at: 990 }], ['c', { n: 5, at: 990 }]]);
    trimHits(at, 2, 100, 1000);
    expect([...at.keys()]).toEqual(['c']);
    const start = new Map([['a', { n: 9, start: 0 }], ['b', { n: 1, start: 990 }], ['c', { n: 5, start: 990 }]]);
    trimHits(start, 2, 100, 1000);
    expect([...start.keys()]).toEqual(['c']);
  });

  it('stays bounded even when every entry matters', () => {
    const m = new Map(Array.from({ length: 101 }, (_, i) => [i, 10] as [number, number]));
    trimMap(m, 100, (n) => n);
    expect(m.size).toBe(90);
  });

  it('a flood of other addresses does not lift a limit', () => {
    const hooks = new RateLimiter();
    const at = Date.now();
    for (let i = 0; i < 4; i++) hooks.allow('me', 3, at);
    for (let i = 0; i < 45_000; i++) hooks.allow(`flood-${i}`, 3, at);
    expect(hooks.allow('me', 3, at)).toBe(false);

    const hit = limiter(3, 60_000);
    for (let i = 0; i < 4; i++) hit('me');
    for (let i = 0; i < 45_000; i++) hit(`flood-${i}`);
    expect(hit('me')).toBe(true);
  });
});
