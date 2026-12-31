import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { join } from 'node:path';
import type { Duplex } from 'node:stream';
import type { App, AppInstance } from '../core/app.js';
import { isLoopbackIp } from '../core/client-ip.js';
import { runInApp } from '../core/current-app.js';
import { parseCookies, type Ctx } from '../core/http.js';
import { id, now, sha256, token } from '../core/util.js';

/**
 * Demo mode, one demo per visitor (PGHL_DEMO_VISITORS): whoever opens the demo gets a copy of the seeded data and an app of their
 * own that works on it, so nothing one visitor changes (language, colours, contacts, deleted deals …) shows up for anybody else.
 *
 * - The main app only seeds and resets. After each seed it writes a snapshot of its database; a visitor's copy starts from that
 *   (about 0.1 s and 40 MB of disk). The cookie `pghl_demo` says which copy a browser belongs to, and core/app.ts hands the whole
 *   request over to that app.
 * - A copy is thrown away when the visitor is done: signed out, nothing asked for in IDLE_MS, or after MAX_AGE_MS. Copies in use
 *   survive the regular reset; the next visitor starts from the new snapshot.
 * - At most `max` copies at once. When all are taken, the one unused for longest makes room – if nobody is using it any more.
 */

export const VISITOR_COOKIE = 'pghl_demo';
const IDLE_MS = 30 * 60_000;
const MAX_AGE_MS = 12 * 3600_000;
/** Opened and left at once (link previews, uptime checks) or signed out: gone sooner. */
const LEFT_MS = 2 * 60_000;
/** An open tab asks for something at least every few minutes; a copy quieter than this may go when a new visitor needs the place. */
const QUIET_MS = 5 * 60_000;
/** Background jobs (workflow waits …) run only for copies somebody is looking at. */
const TICK_MS = 2 * 60_000;
/** New copies per address in OPEN_WINDOW_MS. */
const OPEN_LIMIT = 15;
const OPEN_WINDOW_MS = 10 * 60_000;

interface Visitor {
  key: string;
  dir: string;
  instance: AppInstance;
  openedAt: number;
  usedAt: number;
  requests: number;
  /** Answers and sockets still open (live updates of a forgotten tab): ended before the copy goes. */
  live: Set<ServerResponse | Duplex>;
}

/** Logins without a cookie (AI apps over MCP, the phone app, the bridge) are found by their token. */
const TOKEN_TABLES: [table: string, column: string][] = [
  ['mcp_oauth_tokens', 'token_hash'],
  ['mobile_devices', 'token_hash'],
  ['agent_bridge_devices', 'token_hash'],
];

export class DemoVisitors {
  private readonly root: string;
  private readonly start: string;
  private readonly visitors = new Map<string, Visitor>();
  private readonly opened = new Map<string, number[]>();

  constructor(
    private readonly app: App,
    private readonly max: number,
  ) {
    this.root = join(app.config.dataDir, 'demo-visitors');
    this.start = join(this.root, 'start');
    // Copies of an earlier run belong to nobody any more; the snapshot stays.
    if (existsSync(this.root)) for (const f of readdirSync(this.root)) if (f !== 'start') rmSync(join(this.root, f), { recursive: true, force: true });
  }

  get count(): number {
    return this.visitors.size;
  }

  ready(): boolean {
    return existsSync(join(this.start, 'pghl.db'));
  }

  /** What every new visitor starts from: the main app's data as it is now (right after a seed). */
  snapshot(): void {
    const next = join(this.root, 'next');
    rmSync(next, { recursive: true, force: true });
    mkdirSync(next, { recursive: true });
    this.app.db.raw.exec(`VACUUM INTO '${join(next, 'pghl.db').replace(/'/g, "''")}'`);
    // Uploaded and generated files; not the backups, and not this folder.
    for (const f of readdirSync(this.app.config.dataDir, { withFileTypes: true })) {
      if (f.isDirectory() && f.name !== 'demo-visitors' && f.name !== 'backups') cpSync(join(this.app.config.dataDir, f.name), join(next, f.name), { recursive: true });
    }
    rmSync(this.start, { recursive: true, force: true });
    renameSync(next, this.start);
  }

  /** The app a request belongs to; undefined = the main app answers (nobody's request yet). */
  appFor(req: IncomingMessage, answer: ServerResponse | Duplex): AppInstance | undefined {
    const v = this.find(req);
    if (!v) return undefined;
    v.usedAt = Date.now();
    v.requests++;
    v.live.add(answer);
    answer.once('close', () => v.live.delete(answer));
    return v.instance;
  }

  private find(req: IncomingMessage): Visitor | undefined {
    const cookie = parseCookies(req.headers.cookie)[VISITOR_COOKIE];
    const own = cookie ? this.visitors.get(sha256(cookie)) : undefined;
    if (own) {
      this.shareOAuthClient(req, own);
      return own;
    }
    const bearer = String(req.headers.authorization ?? '').match(/^Bearer\s+(.+)$/i)?.[1];
    return bearer ? this.byHash(TOKEN_TABLES, sha256(bearer)) : undefined;
  }

  private byHash(tables: [string, string][], hash: string): Visitor | undefined {
    for (const v of this.visitors.values()) for (const [table, column] of tables) if (v.instance.app.db.get(`SELECT 1 AS x FROM ${table} WHERE ${column} = ?`, hash)) return v;
    return undefined;
  }

  /** An AI app registers itself (POST /oauth/register) before its user shows up with a cookie: the main app keeps it, the copy gets it here. */
  private shareOAuthClient(req: IncomingMessage, v: Visitor) {
    if (!req.url?.startsWith('/oauth/authorize')) return;
    const clientId = new URL(req.url, 'http://local').searchParams.get('client_id') ?? '';
    const client = this.app.db.get('SELECT * FROM mcp_oauth_clients WHERE id = ?', clientId);
    if (client && !v.instance.app.db.get('SELECT 1 AS x FROM mcp_oauth_clients WHERE id = ?', clientId)) v.instance.app.db.insert('mcp_oauth_clients', client);
  }

  /** The copy a code or token in a request body belongs to (OAuth token exchange, pairing the bridge). */
  byBody(pattern: string, body: any): AppInstance | undefined {
    const text = (x: unknown) => (typeof x === 'string' && x ? x : undefined);
    const look = (table: string, column: string, secret: string | undefined) => (secret ? this.byHash([[table, column]], sha256(secret)) : undefined);
    let v: Visitor | undefined;
    if (pattern === '/oauth/token') v = look('mcp_oauth_codes', 'code_hash', text(body?.code)) ?? look('mcp_oauth_tokens', 'token_hash', text(body?.refresh_token));
    else if (pattern === '/oauth/revoke') v = look('mcp_oauth_tokens', 'token_hash', text(body?.token));
    else if (pattern === '/api/agent/bridge/pair') v = look('agent_bridge_codes', 'code_hash', text(body?.code)?.toUpperCase().replace(/[^A-Z0-9]/g, ''));
    if (v) v.usedAt = Date.now();
    return v?.instance;
  }

  /** A fresh copy for this browser (sets its cookie); undefined when there is no place or this address opened too many. */
  open(ctx: Ctx): AppInstance | undefined {
    if (!this.ready() || !this.allowed(ctx.ip) || !this.makeRoom()) return undefined;
    const secret = token(32);
    const dir = join(this.root, id());
    let instance: AppInstance;
    try {
      cpSync(this.start, dir, { recursive: true });
      instance = this.app.services.spawnApp({ dataDir: dir, dbFile: join(dir, 'pghl.db'), port: 0, host: '127.0.0.1', tickMs: 0, demoVisitors: 0, demoVisitor: true });
    } catch (e) {
      console.error('[demo] Kopie für Besucher nicht angelegt:', e);
      rmSync(dir, { recursive: true, force: true });
      return undefined;
    }
    // Small page cache: many copies, each used by one person.
    instance.app.db.raw.exec('PRAGMA cache_size = -4000');
    // Its own loopback address, for the calls an app makes to itself (MCP relays REST).
    void instance.listen();
    const t = Date.now();
    const key = sha256(secret);
    this.visitors.set(key, { key, dir, instance, openedAt: t, usedAt: t, requests: 0, live: new Set() });
    ctx.setCookie(VISITOR_COOKIE, secret, { maxAge: MAX_AGE_MS / 1000 });
    return instance;
  }

  private allowed(ip: string): boolean {
    if (isLoopbackIp(ip)) return true;
    const t = Date.now();
    for (const [k, times] of this.opened) if (t - times[times.length - 1] > OPEN_WINDOW_MS) this.opened.delete(k);
    const recent = (this.opened.get(ip) ?? []).filter((x) => t - x < OPEN_WINDOW_MS);
    if (recent.length >= OPEN_LIMIT) return false;
    this.opened.set(ip, [...recent, t]);
    return true;
  }

  private makeRoom(): boolean {
    if (this.visitors.size < this.max) return true;
    const quiet = [...this.visitors.values()].sort((a, b) => a.usedAt - b.usedAt)[0];
    if (!quiet || Date.now() - quiet.usedAt < (this.left(quiet) ? LEFT_MS : QUIET_MS)) return false;
    void this.close(quiet);
    return true;
  }

  private left(v: Visitor): boolean {
    if (v.requests < 3) return true;
    const db = v.instance.app.db;
    return !db.get('SELECT 1 AS x FROM sessions WHERE expires_at > ?', now()) && !TOKEN_TABLES.some(([table]) => db.get(`SELECT 1 AS x FROM ${table}`));
  }

  /** Scheduler round: throws away what nobody uses any more and runs the background jobs of the copies in use. */
  async tick(at = Date.now()): Promise<void> {
    for (const v of [...this.visitors.values()]) {
      const idle = at - v.usedAt;
      if (idle > IDLE_MS || at - v.openedAt > MAX_AGE_MS || (idle > LEFT_MS && this.left(v))) await this.close(v);
      else if (idle < TICK_MS) await runInApp(v.instance.app, () => v.instance.app.tick());
    }
  }

  private async close(v: Visitor): Promise<void> {
    if (!this.visitors.delete(v.key)) return;
    for (const answer of v.live) answer.destroy();
    v.instance.server.closeAllConnections();
    try {
      // One round for what the ended answers still clean up.
      await new Promise((r) => setImmediate(r));
      await v.instance.close();
    } catch (e) {
      console.error('[demo] Kopie eines Besuchers nicht sauber beendet:', e);
    }
    rmSync(v.dir, { recursive: true, force: true });
  }

  async closeAll(): Promise<void> {
    await Promise.all([...this.visitors.values()].map((v) => this.close(v)));
  }
}
