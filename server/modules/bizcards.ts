import { createHmac, timingSafeEqual } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { App, Module } from '../core/app.js';
import { contentMatches, extFor } from '../core/files.js';
import { bad, HttpError, html, notFound, str, type Ctx, type RawResult } from '../core/http.js';
import { trimHits } from '../core/limits.js';
import { messagePage } from '../core/page.js';
import { grants } from '../core/permissions.js';
import { addDaysYmd, ymdInTz } from '../core/time.js';
import { id, normalizeEmail, normalizePhone, now, slugify, uniq } from '../core/util.js';
import { dataLang, dataText } from '../i18n/data.js';
import { BIZCARDS_TEXTS } from '../i18n/data/bizcards.js';
import { acceptGuestLang, guestLangOf, guestT } from '../i18n/guest.js';
import { chatWithTools } from '../services/agent-llm.js';
import { extractJson } from '../services/ai-compat.js';
import { textCost } from '../services/ai-presets.js';
import { CARD_ICONS } from '../services/bizcards-icons.js';
import { cardQrSvg, cleanCard, cleanLook, cleanScan, cleanSource, merged, SCAN_SCHEMA, SCAN_SYSTEM, signatureHtml, vcard, type CardData, type CardLook, type ScanFields, type Source } from '../services/bizcards-model.js';
import { cardPage } from '../services/bizcards-page.js';
import { contactName, getContact, logActivity, upsertContact } from '../services/contacts.js';
import { peopleOf } from '../services/team-people.js';

/**
 * Digital business cards (docs/business-cards.md): every team member has one or more cards with a public page, a QR code and a
 * vCard. Details a visitor sends back, and paper cards that are scanned, become one contact owned by the cardholder.
 */

interface CardRow {
  id: string;
  location_id: string;
  user_id: string;
  slug: string;
  label: string;
  data: CardData;
  meeting_at: string;
  created_at: string;
  updated_at: string;
}
type EventKind = 'open' | 'save' | 'exchange';

const TAG = 'business-card';
const DAYS = 30;
/** A visitor's form: not faster than a person can type, not older than a day. */
const MIN_AGE = 2_500;
const MAX_AGE = 24 * 3600_000;
const WINDOW = 10 * 60_000;
/** Many people share one address at an event, so the limit per address is generous and a second one protects the card. */
const PER_IP = 25;
const PER_CARD = 150;
const IMAGE_MAX = 8 * 1024 * 1024;

const parse = <T>(v: unknown, fallback: T): T => {
  try {
    return typeof v === 'string' ? ((JSON.parse(v) as T) ?? fallback) : fallback;
  } catch {
    return fallback;
  }
};

export const bizcardsModule: Module = {
  name: 'bizcards',
  migrations: [
    [
      '001-init',
      `
      CREATE TABLE bizcards (
        id TEXT PRIMARY KEY, location_id TEXT NOT NULL REFERENCES locations(id) ON DELETE CASCADE,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        slug TEXT NOT NULL UNIQUE, label TEXT NOT NULL DEFAULT '', data TEXT NOT NULL DEFAULT '{}',
        meeting_at TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
        -- a deleted card stays recoverable: gone from every list, its address free again
        deleted_at TEXT NOT NULL DEFAULT ''
      );
      CREATE INDEX bizcards_owner ON bizcards(location_id, user_id);
      CREATE TABLE bizcard_looks (
        location_id TEXT PRIMARY KEY REFERENCES locations(id) ON DELETE CASCADE, data TEXT NOT NULL, updated_at TEXT NOT NULL
      );
      CREATE TABLE bizcard_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT, location_id TEXT NOT NULL REFERENCES locations(id) ON DELETE CASCADE,
        card_id TEXT NOT NULL REFERENCES bizcards(id) ON DELETE CASCADE,
        kind TEXT NOT NULL, source TEXT NOT NULL, created_at TEXT NOT NULL
      );
      CREATE INDEX bizcard_events_card ON bizcard_events(card_id, created_at);
      CREATE TABLE bizcard_leads (
        id TEXT PRIMARY KEY, location_id TEXT NOT NULL REFERENCES locations(id) ON DELETE CASCADE,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        contact_id TEXT NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
        via TEXT NOT NULL, met_at TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL,
        UNIQUE (user_id, contact_id)
      );
      CREATE INDEX bizcard_leads_owner ON bizcard_leads(location_id, user_id, created_at);
      `,
    ],
  ],
  register(app) {
    const { db, router } = app;
    const uploads = join(app.config.dataDir, 'uploads');
    const hits = new Map<string, number[]>();

    const limited = (key: string, max: number) => {
      const t = Date.now();
      const list = (hits.get(key) ?? []).filter((x) => t - x < WINDOW);
      if (list.length >= max) return true;
      list.push(t);
      hits.set(key, list);
      trimHits(hits, 5000, WINDOW);
      return false;
    };
    const sign = (slug: string, ts: string) => createHmac('sha256', app.config.secret).update(`bizcard:${slug}:${ts}`).digest('base64url').slice(0, 24);
    const ticket = (slug: string) => {
      const ts = Date.now().toString(36);
      return `${ts}.${sign(slug, ts)}`;
    };
    /** Age of the form in ms, or null when the stamp is not ours. */
    const ticketAge = (slug: string, v: unknown): number | null => {
      const [ts, mac] = String(v ?? '').split('.');
      if (!ts || !mac || !/^[0-9a-z]{6,12}$/.test(ts)) return null;
      const want = Buffer.from(sign(slug, ts));
      const got = Buffer.from(mac);
      return want.length === got.length && timingSafeEqual(want, got) ? Date.now() - parseInt(ts, 36) : null;
    };

    // --- reading -----------------------------------------------------------------------------------
    const shape = (row: any): CardRow => ({ ...row, data: cleanCard(parse(row.data, {})) });
    const bySlug = (slug: string) => {
      const row = /^[a-z0-9-]{1,80}$/.test(slug) ? db.get("SELECT * FROM bizcards WHERE slug = ? AND deleted_at = ''", slug) : undefined;
      return row ? shape(row) : undefined;
    };
    const lookOf = (loc: string): CardLook => {
      const row = db.get<{ data: string }>('SELECT data FROM bizcard_looks WHERE location_id = ?', loc);
      if (row) return cleanLook(parse(row.data, {}));
      const l = app.location(loc) as any;
      return cleanLook({ company: l?.name, website: l?.website, address: String(l?.address ?? '').replace(/\s*\n\s*/g, ', '), logo_url: l?.logo_url, accent: l?.settings?.branding?.color });
    };
    const base = () => app.baseUrl();
    const link = (slug: string, s?: Source) => `${base()}/card/${slug}${s && s !== 'link' ? `?s=${s}` : ''}`;
    const out = (c: CardRow, owner?: string) => ({ ...c, owner, url: link(c.slug) });

    const me = (ctx: Ctx) => {
      if (!ctx.user) throw new HttpError(403, 'Visitenkarten gehören zu einer Person. Bitte mit einem Benutzerkonto anmelden.');
      return ctx.user;
    };
    /** Owners and admins: agency admins and whoever may change the sub-account's settings. */
    const manages = (ctx: Ctx) => {
      const u = me(ctx) as any;
      return u.role === 'admin' || !u.permissions || grants(u.permissions, 'settings');
    };
    const mine = (ctx: Ctx): CardRow => {
      const row = db.get("SELECT * FROM bizcards WHERE id = ? AND location_id = ? AND deleted_at = ''", ctx.params.id, ctx.locationId);
      if (!row || (row.user_id !== me(ctx).id && !manages(ctx))) throw notFound('Visitenkarte nicht gefunden');
      return shape(row);
    };
    const freeSlug = (name: string) => {
      const start = slugify(name).slice(0, 50).replace(/-+$/, '') || 'card';
      for (let n = 1; n < 200; n++) {
        const s = n === 1 ? start : `${start}-${n}`;
        if (!db.get('SELECT 1 AS x FROM bizcards WHERE slug = ?', s)) return s;
      }
      return `${start}-${id(8).toLowerCase()}`;
    };
    const calendarsOf = (loc: string) => db.all<{ name: string; slug: string }>('SELECT name, slug FROM calendars WHERE location_id = ? AND active = 1 ORDER BY name', loc).map((c) => ({ name: c.name, url: `${base()}/book/${c.slug}` }));

    // --- my cards ----------------------------------------------------------------------------------
    const newOf = (loc: string, userId: string, limit = 50) =>
      db
        .all(
          `SELECT l.contact_id, l.via, l.met_at, l.created_at, c.first_name, c.last_name, c.email, c.phone, c.company
           FROM bizcard_leads l JOIN contacts c ON c.id = l.contact_id AND c.location_id = l.location_id
           WHERE l.location_id = ? AND l.user_id = ? ORDER BY l.created_at DESC LIMIT ?`,
          loc,
          userId,
          limit,
        )
        .map((r) => ({ contact_id: r.contact_id, via: r.via, met_at: r.met_at, created_at: r.created_at, name: contactName(r), company: r.company }));

    router.get('/api/cards', 'location', (ctx) => {
      const u = me(ctx);
      return {
        cards: db.all("SELECT * FROM bizcards WHERE location_id = ? AND deleted_at = '' AND user_id = ? ORDER BY created_at, rowid", ctx.locationId, u.id).map((r) => out(shape(r))),
        look: lookOf(ctx.locationId),
        manages: manages(ctx),
        calendars: calendarsOf(ctx.locationId),
        leads: newOf(ctx.locationId, u.id),
      };
    });

    /** One click: a card filled from what the portal already knows about the person. */
    router.post('/api/cards', 'location', (ctx) => {
      const u = me(ctx);
      const forId = ctx.body.user_id ? String(ctx.body.user_id) : u.id;
      if (forId !== u.id && !manages(ctx)) throw new HttpError(403, 'Nur Inhaber und Admins erstellen Visitenkarten für das Team');
      const person = forId === u.id ? u : peopleOf(app, ctx.locationId, '').find((p) => p.id === forId);
      if (!person) throw notFound('Diese Person gehört nicht zum Team');
      const count = db.get<{ n: number }>("SELECT COUNT(*) n FROM bizcards WHERE location_id = ? AND deleted_at = '' AND user_id = ?", ctx.locationId, forId)!.n;
      if (count >= 10) throw bad('Höchstens 10 Visitenkarten pro Person');
      // A further card starts as a copy of the first one.
      const first = db.get("SELECT * FROM bizcards WHERE location_id = ? AND deleted_at = '' AND user_id = ? ORDER BY created_at, rowid LIMIT 1", ctx.locationId, forId);
      const hr = first ? undefined : profileOf(app, ctx.locationId, forId);
      const data = first ? shape(first).data : cleanCard({ name: person.name || person.email, email: person.email, ...hr });
      const row = {
        id: id(),
        location_id: ctx.locationId,
        user_id: forId,
        slug: freeSlug(data.name),
        label: str(ctx.body.label, 'Name der Karte', { max: 60 }) || (count ? `Karte ${count + 1}` : 'Hauptkarte'),
        data,
        meeting_at: '',
        created_at: now(),
        updated_at: now(),
      };
      db.insert('bizcards', row);
      return out(row);
    });

    // Before /api/cards/:id: the router takes the first match.
    router.put('/api/cards/look', 'location', (ctx) => {
      if (!manages(ctx)) throw new HttpError(403, 'Nur Inhaber und Admins ändern das Aussehen der Firma');
      const data = JSON.stringify(cleanLook({ ...lookOf(ctx.locationId), ...ctx.body }));
      db.run('INSERT INTO bizcard_looks (location_id, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(location_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at', ctx.locationId, data, now());
      return lookOf(ctx.locationId);
    });

    router.put('/api/cards/:id', 'location', (ctx) => {
      const cur = mine(ctx);
      const patch: Record<string, any> = { updated_at: now() };
      if (ctx.body.data) {
        const data = cleanCard({ ...cur.data, ...ctx.body.data });
        if (!data.name) throw bad('Bitte einen Namen eintragen');
        const wrong = { email: 'Bitte die E-Mail-Adresse prüfen', phone: 'Bitte die Telefonnummer prüfen', website: 'Bitte die Webseite prüfen', book_url: 'Bitte den Link für Treffen prüfen' } as const;
        for (const [k, message] of Object.entries(wrong) as [keyof typeof wrong, string][]) {
          if (String(ctx.body.data[k] ?? '').trim() && !data[k]) throw bad(message);
        }
        const links = Array.isArray(ctx.body.data.links) ? ctx.body.data.links.filter((l: any) => String(l?.url ?? '').trim()) : [];
        if (links.length > data.links.length && links.length <= 12) throw bad('Bitte die Links prüfen');
        patch.data = data;
      }
      if (ctx.body.label !== undefined) patch.label = str(ctx.body.label, 'Name der Karte', { max: 60 }) || cur.label;
      if (ctx.body.meeting_at !== undefined) patch.meeting_at = str(ctx.body.meeting_at, 'Ort', { max: 80 });
      db.update('bizcards', cur.id, patch);
      return out(shape(db.get('SELECT * FROM bizcards WHERE id = ?', cur.id)));
    });

    router.delete('/api/cards/:id', 'location', (ctx) => {
      const c = mine(ctx);
      // '~' never occurs in an address, so the old link and code stop working at once.
      db.update('bizcards', c.id, { slug: `${c.slug}~${c.id}`, deleted_at: now() });
      return { ok: true };
    });

    // --- team and company look ---------------------------------------------------------------------
    router.get('/api/cards/team', 'location', (ctx) => {
      if (!manages(ctx)) throw new HttpError(403, 'Nur Inhaber und Admins sehen die Visitenkarten des Teams');
      const cards = db.all("SELECT * FROM bizcards WHERE location_id = ? AND deleted_at = '' ORDER BY created_at, rowid", ctx.locationId).map(shape);
      return { people: peopleOf(app, ctx.locationId, '').map((p) => ({ id: p.id, name: p.name || p.email, email: p.email, cards: cards.filter((c) => c.user_id === p.id).map((c) => out(c, p.name)) })) };
    });

    /** Photos, banners and logos. Same checks as /api/uploads, which needs the pages permission that not every member has. */
    router.post('/api/cards/image', 'location', (ctx) => {
      const u = me(ctx);
      if (limited(`img:${u.id}`, 40)) throw new HttpError(429, 'Zu viele Bilder. Bitte kurz warten.');
      const { mime, data } = picture(ctx.body.data);
      mkdirSync(uploads, { recursive: true });
      const file = `${id(20)}${extFor(mime)}`;
      writeFileSync(join(uploads, file), data);
      db.insert('uploads', { id: id(), location_id: ctx.locationId, name: str(ctx.body.name, 'Dateiname', { max: 200 }) || 'card', file, mime, size: data.length, created_at: now() });
      return { url: `/uploads/${file}` };
    });

    // --- sharing -----------------------------------------------------------------------------------
    router.get('/api/cards/:id/code.svg', 'location', (ctx): RawResult => {
      const c = mine(ctx);
      return { __raw: true, status: 200, headers: { 'content-type': 'image/svg+xml; charset=utf-8', 'cache-control': 'private, no-cache' }, body: cardQrSvg(link(c.slug, ctx.query.get('s') === 'call' ? 'call' : 'qr'), lookOf(ctx.locationId).accent) };
    });
    router.get('/api/cards/:id/signature', 'location', (ctx) => {
      const c = mine(ctx);
      const look = lookOf(ctx.locationId);
      return { html: signatureHtml(merged(c.data, look), look, link(c.slug, 'signature'), base(), guestT(guestLangOf(app, ctx.locationId))) };
    });

    router.get('/api/cards/:id/stats', 'location', (ctx) => {
      const c = mine(ctx);
      const tz = app.location(ctx.locationId)?.timezone || 'UTC';
      const today = ymdInTz(new Date(), tz);
      const days = Array.from({ length: DAYS }, (_, i) => ({ day: addDaysYmd(today, i - DAYS + 1), open: 0, save: 0, exchange: 0 }));
      const at = new Map(days.map((d) => [d.day, d]));
      const total = { open: 0, save: 0, exchange: 0 };
      const sources: Record<string, typeof total> = {};
      for (const e of db.all<{ kind: EventKind; source: string; created_at: string }>('SELECT kind, source, created_at FROM bizcard_events WHERE card_id = ? AND created_at >= ?', c.id, new Date(Date.now() - (DAYS + 1) * 86400_000).toISOString())) {
        const d = at.get(ymdInTz(new Date(e.created_at), tz));
        if (!d) continue;
        d[e.kind]++;
        total[e.kind]++;
        (sources[e.source] ??= { open: 0, save: 0, exchange: 0 })[e.kind]++;
      }
      return { days, total, sources };
    });

    // --- one lead per person -----------------------------------------------------------------------
    /**
     * Saves somebody's details as one contact owned by the cardholder. A contact that is already there keeps everything it has: only
     * empty fields are filled, and its owner stays.
     */
    const saveLead = (loc: string, userId: string, f: ScanFields & { note?: string }, o: { via: 'exchange' | 'scan'; metAt: string; card: string; byUser?: string }) => {
      const email = normalizeEmail(f.email);
      const phone = normalizePhone(f.phone);
      const publicInput = o.via === 'exchange';
      const found =
        (email && db.get<{ id: string }>('SELECT id FROM contacts WHERE location_id = ? AND email = ?', loc, email)) ||
        (phone && !(publicInput && email) && db.get<{ id: string }>('SELECT id FROM contacts WHERE location_id = ? AND phone = ?', loc, phone)) ||
        undefined;
      const had = found ? getContact(app, loc, found.id) : undefined;
      const input: Record<string, any> = {};
      const named = !!(had?.first_name || had?.last_name);
      for (const k of ['first_name', 'last_name', 'company', 'website'] as const) if (f[k] && !(had as any)?.[k] && !(named && k.endsWith('_name'))) input[k] = f[k];
      if (email) input.email = email;
      if (phone) input.phone = phone;
      // A scan was checked by a team member, but it still does not replace an address the CRM already has.
      if (had && !publicInput) for (const k of ['email', 'phone'] as const) if ((had as any)[k]) delete input[k];
      if (had && !publicInput) input.id = had.id;
      if (!had?.assigned_to) input.assigned_to = userId;
      const job = f.title && db.all<{ key: string; label: string }>('SELECT key, label FROM custom_fields WHERE location_id = ?', loc).find((d) => /^(job[ _]?title|position|berufsbezeichnung|jobtitel)$/i.test(d.key) || /^(job title|position|berufsbezeichnung|jobtitel)$/i.test(d.label));
      if (job && !had?.custom?.[job.key]) input.custom = { [job.key]: f.title };
      const tags = uniq([TAG, ...(o.metAt ? [`met: ${o.metAt}`] : [])]);
      const { contact, created } = upsertContact(app, loc, input, { source: 'Visitenkarte', tags, publicInput });

      const known = db.get<{ created_at: string }>('SELECT created_at FROM bizcard_leads WHERE user_id = ? AND contact_id = ?', userId, contact.id);
      const again = !!known && Date.now() - Date.parse(known.created_at) < WINDOW;
      db.run(
        `INSERT INTO bizcard_leads (id, location_id, user_id, contact_id, via, met_at, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(user_id, contact_id) DO UPDATE SET via = excluded.via, met_at = excluded.met_at, created_at = excluded.created_at`,
        id(),
        loc,
        userId,
        contact.id,
        o.via,
        o.metAt,
        now(),
      );
      // The same form sent twice (double tap, slow network) is one event.
      if (!again) {
        const where = o.metAt ? ` (getroffen bei: ${o.metAt})` : '';
        logActivity(app, loc, contact.id, 'bizcard.lead', `${publicInput ? `Hat über die Visitenkarte „${o.card}“ die eigenen Daten geschickt` : 'Von einer gescannten Papierkarte angelegt'}${where}${f.title && !input.custom ? `, Position: ${f.title}` : ''}`, { via: o.via, met_at: o.metAt });
      }
      const note = String(f.note ?? '').trim().slice(0, 500);
      if (note && !again) db.insert('notes', { id: id(), location_id: loc, contact_id: contact.id, body: publicInput ? `Aus dem Formular der Visitenkarte: ${note}` : note, user_id: o.byUser ?? null, created_at: now() });
      return { contact, created, again };
    };

    // --- scanner -----------------------------------------------------------------------------------
    router.post('/api/cards/scan', 'location', async (ctx) => {
      const u = me(ctx);
      const { mime, data } = picture(ctx.body.data);
      if (limited(`scan:${u.id}`, 40)) throw new HttpError(429, 'Zu viele Scans. Bitte kurz warten.');
      const svc = app.services.aiConnections;
      const conn = svc?.resolve?.(ctx.locationId, 'vision');
      /** Not an error: the form opens empty and says why. */
      const byHand = (why: string) => ({ unavailable: dataText(why, dataLang(ctx.req), BIZCARDS_TEXTS) });
      if (!conn) return byHand('Es ist keine KI eingerichtet, die Bilder lesen kann (Einstellungen → KI-Anbieter). Du kannst die Daten unten selbst eintippen.');
      if (conn.wire !== 'anthropic' && conn.wire !== 'openai') return byHand(`„${conn.label}“ kann keine Bilder lesen. Du kannst die Daten unten selbst eintippen.`);
      try {
        const r = await chatWithTools(
          {
            connection: conn,
            system: SCAN_SYSTEM,
            messages: [{ role: 'user', content: [{ type: 'image', mediaType: mime, data: data.toString('base64'), name: 'card' }, { type: 'text', text: 'Read this business card and return the JSON object.' }] }],
            tools: [],
            maxTokens: 1500,
            timeoutMs: 60_000,
            schema: SCAN_SCHEMA,
            app: { baseUrl: base(), name: 'HyperLevel' },
          } as any,
          svc.fetchFor(conn),
        );
        svc.recordUsage?.(conn.connectionId, ctx.locationId, r.usage, textCost({ ...conn, model: r.model }, r.usage));
        let raw: unknown;
        try {
          raw = JSON.parse(extractJson(r.text));
        } catch {
          return byHand('Die Antwort der KI ließ sich nicht lesen. Versuch ein schärferes Foto oder tipp die Daten unten selbst ein.');
        }
        const fields = cleanScan(raw);
        if (!Object.values(fields).some(Boolean)) return byHand('Auf diesem Foto sind keine Daten zu erkennen. Versuch es näher und mit mehr Licht oder tipp die Daten unten selbst ein.');
        return { fields, model: r.model || conn.model };
      } catch (e) {
        console.error('[bizcards] scan:', (e as Error).message);
        return byHand(`„${conn.label}“ konnte das Foto gerade nicht lesen. Du kannst die Daten unten selbst eintippen.`);
      }
    });
    router.post('/api/cards/scan/save', 'location', (ctx) => {
      const u = me(ctx);
      const f = { ...cleanScan(ctx.body), note: ctx.body.note };
      if (String(ctx.body.email ?? '').trim() && !f.email) throw bad('Bitte die E-Mail-Adresse prüfen');
      if (!f.first_name && !f.last_name && !f.company) throw bad('Bitte einen Namen oder eine Firma eintragen');
      if (!f.email && !f.phone) throw bad('Bitte eine E-Mail-Adresse oder Telefonnummer eintragen');
      const r = saveLead(ctx.locationId, u.id, f, { via: 'scan', metAt: str(ctx.body.met_at, 'Ort', { max: 80 }), card: '', byUser: u.id });
      return { contact_id: r.contact.id, name: contactName(r.contact), created: r.created };
    });

    // --- public ------------------------------------------------------------------------------------
    const gone = (ctx: Ctx) => html(messagePage('Visitenkarte nicht gefunden', 'Diese Visitenkarte gibt es nicht mehr. Bitte frag nach einem neuen Link.', guestT(acceptGuestLang(ctx.req.headers['accept-language']))), 404);
    const event = (c: CardRow, kind: EventKind, source: unknown) => db.insert('bizcard_events', { location_id: c.location_id, card_id: c.id, kind, source: cleanSource(source), created_at: now() });
    /** Link previews and crawlers are not visitors. */
    const robot = (ctx: Ctx) => /bot|crawl|spider|preview|facebookexternalhit|whatsapp|slack|curl|wget|python/i.test(String(ctx.req.headers['user-agent'] ?? ''));

    router.get('/card/:slug', 'public', (ctx) => {
      const c = bySlug(ctx.params.slug);
      if (!c) return gone(ctx);
      const look = lookOf(c.location_id);
      const r = html(cardPage({ card: merged(c.data, look), look, slug: c.slug, url: link(c.slug), source: cleanSource(ctx.query.get('s')), ticket: ticket(c.slug), preview: ctx.query.get('preview') === '1' }, guestT(guestLangOf(app, c.location_id))));
      r.headers['cache-control'] = 'no-store';
      return r;
    });
    router.get('/card/:slug/contact.vcf', 'public', (ctx): RawResult => {
      const c = bySlug(ctx.params.slug);
      if (!c) return gone(ctx);
      const card = merged(c.data, lookOf(c.location_id));
      if (ctx.method === 'GET' && ctx.query.get('preview') !== '1' && !robot(ctx) && !limited(`save:${ctx.ip}:${c.id}`, 20)) event(c, 'save', ctx.query.get('s'));
      return { __raw: true, status: 200, headers: { 'content-type': 'text/vcard; charset=utf-8', 'content-disposition': `inline; filename="${c.slug}.vcf"`, 'cache-control': 'no-store', 'x-robots-tag': 'noindex' }, body: vcard(card, link(c.slug), photoOf(uploads, card.photo_url)) };
    });
    router.get('/card-icon/:name', 'public', (ctx): RawResult => {
      const name = ctx.params.name.replace(/\.png$/, '');
      const icon = Object.hasOwn(CARD_ICONS, name) ? CARD_ICONS[name] : undefined;
      if (!icon) throw notFound();
      return { __raw: true, status: 200, headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=2592000', 'access-control-allow-origin': '*' }, body: Buffer.from(icon, 'base64') };
    });
    router.post('/api/public/cards/:slug/seen', 'public', (ctx) => {
      const c = bySlug(ctx.params.slug);
      if (c && !robot(ctx) && !limited(`open:${ctx.ip}:${c.id}`, 60)) event(c, 'open', ctx.body.s);
      return { ok: true };
    });
    router.post('/api/public/cards/:slug/exchange', 'public', (ctx) => {
      const c = bySlug(ctx.params.slug);
      if (!c) throw notFound(guestT(acceptGuestLang(ctx.req.headers['accept-language']))('Diese Visitenkarte gibt es nicht mehr. Bitte frag nach einem neuen Link.'));
      const g = guestT(guestLangOf(app, c.location_id));
      // Filled trap field: looks sent, nothing is saved.
      if (ctx.body._hp) return { ok: true };
      const age = ticketAge(c.slug, ctx.body.k);
      if (age === null || age > MAX_AGE) throw bad(g('Diese Seite ist nicht mehr aktuell. Bitte lade sie neu und versuch es noch einmal.'));
      if (age < MIN_AGE) throw new HttpError(429, g('Das ging sehr schnell. Bitte warte kurz und schick es noch einmal.'));
      const f = { ...cleanScan(ctx.body), note: ctx.body.note };
      if (!f.first_name && !f.last_name) throw bad(g('Bitte trag deinen Namen ein.'));
      if (String(ctx.body.email ?? '').trim() && !f.email) throw bad(g('Bitte prüf die E-Mail-Adresse.'));
      if (String(ctx.body.phone ?? '').trim() && !f.phone) throw bad(g('Bitte prüf die Telefonnummer.'));
      if (!f.email && !f.phone) throw bad(g('Bitte trag eine E-Mail-Adresse oder Telefonnummer ein.'));
      if ([f.first_name, f.last_name, f.company, f.title].some((v) => /https?:|www\.|<|\[url/i.test(v))) throw bad(g('Bitte trag deine Daten ohne Links ein.'));
      if (limited(`ex:${ctx.ip}`, PER_IP) || limited(`card:${c.id}`, PER_CARD)) throw new HttpError(429, g('Gerade kommen sehr viele Einträge. Bitte versuch es in ein paar Minuten noch einmal.'));
      const r = saveLead(c.location_id, c.user_id, f, { via: 'exchange', metAt: c.meeting_at, card: c.label });
      if (!r.again) {
        event(c, 'exchange', ctx.body.s);
        void Promise.resolve(app.services.pushNotify?.({ locationId: c.location_id, userIds: [c.user_id], kind: 'tasks', title: 'Neu über deine Visitenkarte', body: `${[f.first_name, f.last_name].filter(Boolean).join(' ')}${f.company ? `, ${f.company}` : ''}`, url: `/app/contacts/${r.contact.id}`, tag: `bizcard-${r.contact.id}` })).catch(() => {});
      }
      // The answer never says whether the person was already known.
      return { ok: true };
    });
  },
};

/** A photo sent as a data: URL; the bytes must match the claimed type. */
function picture(v: unknown): { mime: string; data: Buffer } {
  const m = String(v ?? '').match(/^data:(image\/(?:png|jpeg|gif|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!m) throw bad('Bitte ein Bild wählen (PNG, JPG, GIF oder WebP)');
  const data = Buffer.from(m[2], 'base64');
  if (data.length > IMAGE_MAX) throw bad('Bild größer als 8 MB');
  if (!contentMatches(m[1], data)) throw bad('Dateiinhalt passt nicht zum Dateityp');
  return { mime: m[1], data };
}

/** The photo inside the vCard: small JPG/PNG uploads only, address books refuse the rest. */
function photoOf(dir: string, url: string): { type: 'JPEG' | 'PNG'; data: Buffer } | undefined {
  const m = url.match(/^\/uploads\/([A-Za-z0-9_-]+\.(png|jpe?g))$/i);
  if (!m) return undefined;
  try {
    const data = readFileSync(join(dir, m[1]));
    return data.length <= 400_000 ? { type: /png/i.test(m[2]) ? 'PNG' : 'JPEG', data } : undefined;
  } catch {
    return undefined;
  }
}

/** Job title and work phone from the staff record, when the person has one. */
function profileOf(app: App, loc: string, userId: string): { title?: string; phone?: string } {
  try {
    const r = app.db.get<any>('SELECT * FROM hr_employees WHERE location_id = ? AND user_id = ?', loc, userId);
    return r ? { title: r.position || '', phone: r.phone || '' } : {};
  } catch {
    return {};
  }
}
