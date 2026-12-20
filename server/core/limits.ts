/**
 * In-memory rate limits and lockouts keep one entry per address, account or key, so they need an upper bound. Emptying a
 * full map would reset everybody's counter – someone with many addresses could lift every limit and lockout that way.
 * These helpers drop what matters least instead: first entries that are over, then the lowest counters (oldest first).
 */

/**
 * Brings a map with more than `max` entries down to 90 % of it (some room, so a full map is not sorted on every request).
 * `weight` says how much an entry matters; 0 or less = it is over and can go.
 */
export function trimMap<K, V>(map: Map<K, V>, max: number, weight: (value: V) => number): void {
  if (map.size <= max) return;
  const alive: [K, number][] = [];
  for (const [key, value] of map) {
    const w = weight(value);
    if (w > 0) alive.push([key, w]);
    else map.delete(key);
  }
  const extra = map.size - Math.floor(max * 0.9);
  if (extra <= 0) return;
  alive.sort((a, b) => a[1] - b[1]); // stable: equal counters stay in the order they came in
  for (const [key] of alive.slice(0, extra)) map.delete(key);
}

type Hits = number[] | { n: number; at: number } | { n: number; start: number };

/** `trimMap` for the usual counters: the times of the hits, or a number of hits since `at`/`start`, within `windowMs`. */
export function trimHits<K>(map: Map<K, Hits>, max: number, windowMs: number, now = Date.now()): void {
  trimMap(map, max, (v) => {
    if (Array.isArray(v)) return v.reduce((n, t) => n + (now - t < windowMs ? 1 : 0), 0);
    return now - ('at' in v ? v.at : v.start) < windowMs ? v.n : 0;
  });
}
