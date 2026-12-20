import type { IncomingMessage } from 'node:http';
import { BlockList, isIP } from 'node:net';

/**
 * Who is asking. Behind a reverse proxy the visitor's address is in `X-Forwarded-For` – but anyone can send that header,
 * so it only counts when the connection itself comes from a proxy we trust. Otherwise every rate limit and login lockout
 * could be dodged with a made-up address as soon as the port is reachable without the proxy.
 */

/** Loopback and private networks: a proxy on the same host, in the same Docker network or in the hoster's internal network. */
const PRIVATE_NETWORKS = [
  '127.0.0.0/8', '10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16', '169.254.0.0/16',
  '100.64.0.0/10', // carrier-grade NAT range: internal network of hosters such as Railway
  '::1/128', 'fc00::/7', 'fe80::/10',
];

/** One spelling per address: IPv4-mapped IPv6 (`::ffff:172.17.0.1`, `::ffff:ac11:1`) becomes IPv4, the zone (`%eth0`) goes. */
function normalizeIp(raw: string): string {
  const ip = raw.trim().replace(/%.*$/, '').toLowerCase();
  const dotted = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/.exec(ip);
  if (dotted) return dotted[1];
  const hex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(ip);
  if (!hex) return ip;
  const [hi, lo] = [parseInt(hex[1], 16), parseInt(hex[2], 16)];
  return `${hi >> 8}.${hi & 255}.${lo >> 8}.${lo & 255}`;
}

/** An `X-Forwarded-For` entry as a bare address ('' when it is none). Some proxies add the port: `1.2.3.4:5678`, `[2001:db8::1]:5678`. */
function forwardedIp(entry: string): string {
  const s = entry.trim();
  const bare = /^\[([^\]]+)\](?::\d+)?$/.exec(s)?.[1] ?? /^(\d{1,3}(?:\.\d{1,3}){3}):\d+$/.exec(s)?.[1] ?? s;
  const ip = normalizeIp(bare);
  return isIP(ip) ? ip : '';
}

export const isLoopbackIp = (ip: string): boolean => ip === '::1' || (isIP(ip) === 4 && ip.startsWith('127.'));

export type ProxyCheck = (peer: string) => boolean;

/**
 * Which connections may set the visitor's address. `list` holds addresses and CIDR networks (PGHL_TRUSTED_PROXIES) and
 * replaces the default (loopback and private networks). A typo throws: guessing here would either open the hole again or
 * put all visitors behind one address.
 */
export function trustedProxies(list?: string[]): ProxyCheck {
  const nets = new BlockList();
  for (const entry of list?.length ? list : PRIVATE_NETWORKS) {
    const [rawIp, prefix, more] = entry.trim().split('/');
    const ip = normalizeIp(rawIp);
    const type = isIP(ip);
    const bits = type === 4 ? 32 : 128;
    const n = prefix === undefined ? bits : /^\d{1,3}$/.test(prefix) ? Number(prefix) : NaN;
    // A prefix on an IPv4-mapped network would count the wrong bits.
    if (!type || more !== undefined || !(n <= bits) || (prefix !== undefined && type === 4 && rawIp.includes(':'))) {
      throw new Error(`PGHL_TRUSTED_PROXIES: "${entry}" is not an IP address or CIDR network (e.g. 10.0.0.5 or 10.0.0.0/8)`);
    }
    nets.addSubnet(ip, n, type === 4 ? 'ipv4' : 'ipv6');
  }
  return (peer) => {
    const type = isIP(peer);
    return type !== 0 && nets.check(peer, type === 4 ? 'ipv4' : 'ipv6');
  };
}

let warned = false;

/**
 * The visitor's address. Of `X-Forwarded-For` only the *rightmost* entries were added by our own proxies
 * (PGHL_PROXY_HOPS, default 1); the leftmost is whatever the client sent. From a connection that is no trusted proxy
 * the header is ignored altogether.
 */
export function clientIp(req: IncomingMessage, opts: { behindProxy: boolean; hops?: number; trusted: ProxyCheck }): string {
  const peer = normalizeIp(req.socket.remoteAddress ?? '');
  if (!opts.behindProxy) return peer;
  const list = String(req.headers['x-forwarded-for'] ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (!list.length) return peer;
  if (!opts.trusted(peer)) {
    if (!warned && peer) {
      warned = true;
      console.warn(`[proxy] X-Forwarded-For from ${peer} ignored: not a trusted proxy. If this is your reverse proxy, add it to PGHL_TRUSTED_PROXIES (docs/self-hosting.md).`);
    }
    return peer;
  }
  const ip = forwardedIp(list[Math.max(0, list.length - Math.max(1, opts.hops ?? 1))]);
  // Loopback means "this server itself" (no limits, MCP relay): a header must never turn another machine into it.
  if (!ip || (isLoopbackIp(ip) && !isLoopbackIp(peer))) return peer;
  return ip;
}
