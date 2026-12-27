import type { App } from '../core/app.js';
import { HttpError } from '../core/http.js';
import { openIfSealed, sealSecret } from '../core/secrets.js';
import { now } from '../core/util.js';
import { companyDomain, isFreeMail } from './objects.js';

/**
 * Client for LeadOcean (https://api.leadocean.io, answers `leadocean.person.v1` and `leadocean.company.v1`). The key belongs to the
 * agency, is stored sealed in `agency_settings` and never leaves the server. Everything here that decides whether a search hit really is
 * the record in question is a pure function (exported for tests): a wrong match is worse than none.
 *
 * What it costs: every person or company returned is one record, e-mail addresses and phone numbers included. Counting, the account call
 * and a lookup that finds nobody are free.
 */

export type FetchLike = (input: string, init?: any) => Promise<Response>;

const BASE = 'https://api.leadocean.io/v1';
const KEY = 'leadocean';
const TIMEOUT_MS = 30_000;
/** Rows one search may return (each is a record). */
const ROWS = 5;

// --- the stored key ---------------------------------------------------------------------------------------------------

export interface LeadoceanConn {
  apiKey: string;
  hint: string;
  updated_at: string;
}

export function readLeadocean(app: App): LeadoceanConn | null {
  const row = app.db.get<{ value: string }>('SELECT value FROM agency_settings WHERE key = ?', KEY);
  if (!row) return null;
  try {
    const v = JSON.parse(row.value);
    const apiKey = v?.key_sealed ? openIfSealed(app, String(v.key_sealed)) : '';
    return apiKey ? { apiKey, hint: String(v.hint ?? ''), updated_at: String(v.updated_at ?? '') } : null;
  } catch {
    return null;
  }
}

export function writeLeadocean(app: App, apiKey: string) {
  const value = JSON.stringify({ key_sealed: sealSecret(app, apiKey), hint: apiKey.length > 8 ? `…${apiKey.slice(-4)}` : '…', updated_at: now() });
  app.db.run('INSERT INTO agency_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value', KEY, value);
}

export const clearLeadocean = (app: App) => app.db.run('DELETE FROM agency_settings WHERE key = ?', KEY);

/** What the browser may see: never the key. */
export const leadoceanOut = (c: LeadoceanConn | null) => (c ? { configured: true, hint: c.hint, updated_at: c.updated_at } : { configured: false });

// --- requests ---------------------------------------------------------------------------------------------------------

/** A problem with the key is a 502 for the browser: a 401 there would mean "you are signed out". */
export function leadoceanError(status: number, data: any): HttpError {
  const detail = String(data?.error?.message ?? data?.message ?? (typeof data?.error === 'string' ? data.error : ''))
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200);
  if (status === 402) return new HttpError(402, 'Das LeadOcean-Kontingent ist aufgebraucht.');
  if (status === 429) return new HttpError(429, 'LeadOcean: zu viele Anfragen. Bitte in ein paar Minuten noch einmal versuchen.');
  if (status === 401) return new HttpError(502, 'LeadOcean lehnt den API-Schlüssel ab. Bitte unter Agentur → Integrationen → Einrichtung prüfen.');
  if (status === 503) return new HttpError(502, 'LeadOcean ist gerade nicht erreichbar. Bitte später noch einmal versuchen.');
  return new HttpError(502, detail ? `LeadOcean meldet einen Fehler (${status}): ${detail}` : `LeadOcean meldet einen Fehler (${status}).`);
}

/** The whole answer, or null when LeadOcean has no such record (404). */
export async function leadoceanCall(f: FetchLike, apiKey: string, method: 'GET' | 'POST', path: string, body?: unknown): Promise<any | null> {
  let status: number;
  let raw: string;
  try {
    const r = await f(BASE + path, {
      method,
      headers: { accept: 'application/json', 'x-api-key': apiKey, ...(body === undefined ? {} : { 'content-type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body),
      redirect: 'manual',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    status = r.status;
    raw = await r.text();
  } catch (e) {
    const name = (e as Error).name;
    if (name === 'TimeoutError' || name === 'AbortError') throw new HttpError(504, 'LeadOcean antwortet nicht (Zeitüberschreitung).');
    throw new HttpError(502, 'LeadOcean ist gerade nicht erreichbar. Bitte später noch einmal versuchen.');
  }
  let data: any = null;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    /* no JSON: an error page */
  }
  if (status === 404 && data?.success === false) return null;
  if (status < 200 || status > 299) throw leadoceanError(status, data);
  if (!data || typeof data !== 'object' || data.success === false || data.data === undefined) throw new HttpError(502, 'LeadOcean hat keine lesbare Antwort geschickt.');
  return data;
}

/** Records an answer cost: what LeadOcean says, else what it returned. */
const cost = (r: any): number => {
  const n = Number(r?.meta?.credits);
  return Number.isFinite(n) && r?.meta?.credits != null ? n : Array.isArray(r?.data) ? r.data.length : 1;
};

/** Checks the key without using a record. */
export async function leadoceanAccount(f: FetchLike, key: string): Promise<{ plan: string; used: number | null; limit: number | null }> {
  const r = await leadoceanCall(f, key, 'GET', '/account');
  const num = (v: unknown) => (typeof v === 'number' ? v : null);
  if (!r) throw leadoceanError(404, null);
  const scopes = r.data?.key?.scopes;
  if (Array.isArray(scopes) && !(scopes.includes('enrich') && scopes.includes('search'))) throw new HttpError(400, 'Der LeadOcean-Schlüssel braucht die Rechte „enrich“ und „search“.');
  return { plan: text(r.data?.account?.plan, 60), used: num(r.data?.records?.used), limit: num(r.data?.records?.ceiling) };
}

// --- values -----------------------------------------------------------------------------------------------------------

const text = (v: unknown, max = 500): string => (typeof v === 'string' || typeof v === 'number' ? String(v).trim().slice(0, max) : '');

/** Names compared without case, accents, punctuation and spacing. */
export const plain = (s: unknown): string =>
  String(s ?? '')
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

const LEGAL = new Set(['inc', 'incorporated', 'llc', 'ltd', 'limited', 'corp', 'corporation', 'co', 'company', 'gmbh', 'ag', 'plc', 'lp', 'llp', 'pllc', 'pc', 'kg', 'ug', 'sa', 'bv', 'the']);
export const plainCompany = (s: unknown): string => {
  const words = plain(s).split(' ');
  return words.filter((w) => !LEGAL.has(w)).join(' ') || words.join(' ');
};

/** First and last word of the name agree ("Dr. Anna M. Berg" is not "Anna Berg", "Anna M. Berg" is). */
export function samePerson(contact: { first_name?: string; last_name?: string }, hit: any): boolean {
  const first = plain(contact.first_name).split(' ')[0];
  const last = plain(contact.last_name).split(' ').pop();
  if (!first || !last) return false;
  const full = plain(hit?.profile_data?.profile_full_name || `${hit?.profile_data?.profile_first_name ?? ''} ${hit?.profile_data?.profile_last_name ?? ''}`).split(' ');
  return full.length > 1 && full[0] === first && full[full.length - 1] === last;
}

/** Sites where a page says nothing about the owner's own domain. */
const PLATFORMS = /(^|\.)(linkedin|facebook|instagram|twitter|x|youtube|tiktok|linktr|yelp|google|threads|pinterest)\.(com|ee|de|co\.uk)$/;
export const ownDomain = (v: unknown): string => {
  const d = companyDomain(v);
  return d && !PLATFORMS.test(d) && !isFreeMail(d) ? d : '';
};

/** The profile name out of a LinkedIn person address ("" for anything else). */
export function linkedinUser(v: unknown): string {
  const m = /linkedin\.com\/in\/([^/?#\s]+)/i.exec(String(v ?? ''));
  if (!m) return '';
  try {
    return decodeURIComponent(m[1]).toLowerCase();
  } catch {
    return m[1].toLowerCase();
  }
}

const EMAIL_RE = /^[^\s@<>",;]+@[^\s@<>",;]+\.[a-z]{2,}$/i;
export const cleanEmail = (v: unknown): string => {
  const s = text(v, 254).toLowerCase();
  return EMAIL_RE.test(s) ? s : '';
};
export const cleanUrl = (v: unknown): string => {
  const s = text(v, 500);
  if (!s) return '';
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    return u.hostname.includes('.') ? u.href.replace(/\/$/, '') : '';
  } catch {
    return '';
  }
};

/** LeadOcean keeps many values in lower case only: "san francisco" → "San Francisco", "vp of sales" → "VP of Sales". */
const UPPER = new Set(['ceo', 'cfo', 'cto', 'coo', 'cmo', 'cio', 'vp', 'svp', 'evp', 'hr', 'it', 'pr', 'llc', 'usa', 'uk']);
const LOWER = new Set(['of', 'and', 'the', 'for', 'in', 'at', 'to', 'de', 'la', 'der', 'die', 'und']);
export const nice = (v: unknown, max = 200): string => {
  const x = text(v, max);
  if (!x || x !== x.toLowerCase()) return x;
  return x.replace(/[\p{L}\p{N}][\p{L}\p{N}\p{M}'’]*/gu, (w, at: number) => (UPPER.has(w) ? w.toUpperCase() : LOWER.has(w) && at > 0 ? w : w[0].toUpperCase() + w.slice(1)));
};

/** Companies come with "US", people with "United States": the name either way. */
export const countryName = (a: any): string => {
  const code = text(a?.country_code || a?.country, 80);
  if (!/^[A-Za-z]{2}$/.test(code)) return nice(a?.country);
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code.toUpperCase()) ?? nice(a?.country);
  } catch {
    return nice(a?.country);
  }
};

/** Best number first, as LeadOcean sorts them. Numbers marked "do not call" are left out. */
export function pickPhone(list: unknown): string {
  for (const x of Array.isArray(list) ? list : []) {
    const p = text(x?.phone, 40);
    if (x?.dnc !== true && p.startsWith('+') && p.replace(/\D/g, '').length >= 8) return p;
  }
  return '';
}

const DELIVERABLE = new Set(['verified', 'catch_all_valid', 'catch_all']);
/** A work address LeadOcean expects to arrive; the one at the known company comes first. `only`: no other company's address. */
export function pickEmail(list: unknown, domain: string, only: boolean): string {
  const all = (Array.isArray(list) ? list : [])
    .filter((x) => x?.type === 'work' && DELIVERABLE.has(x?.status))
    .map((x) => cleanEmail(x.email))
    .filter(Boolean);
  return all.find((e) => !!domain && companyDomain(e) === domain) ?? (only ? '' : (all[0] ?? ''));
}

/** info@, sales@ …: whoever LeadOcean lists there is not necessarily this contact. */
export const sharedMailbox = (email: string): boolean => /^(info|office|sales|contact|hello|support|service|admin|team|mail|billing|accounting|jobs|hr|marketing|kontakt|buero|verkauf|noreply|no-reply)@/i.test(email);

// --- lookups ----------------------------------------------------------------------------------------------------------

export interface PersonQuery {
  first_name: string;
  last_name: string;
  linkedin: string;
  email: string;
  domain: string;
  company: string;
}
export interface Lookup<T> {
  hit: T | 'several' | undefined;
  credits: number;
}

/** Without this list the search hides everybody without a deliverable address. */
const EVERY_STATUS = ['verified', 'catch_all_valid', 'catch_all', 'risky', 'unknown', 'untested', 'invalid', 'role', 'disposable', 'spam_trap', 'abuse', 'derived', 'verified_previous_company', 'shared', 'none'];

/** Found by profile or address, so a nickname ("Bob" for "Robert") is fine, but a completely different name is somebody else. */
const nameFits = (q: PersonQuery, hit: any): boolean => {
  const p = hit?.profile_data;
  const full = new Set(plain(p?.profile_full_name || `${p?.profile_first_name ?? ''} ${p?.profile_last_name ?? ''}`).split(' '));
  const mine = plain(`${q.first_name} ${q.last_name}`).split(' ').filter((w) => w.length > 1);
  return !mine.length || mine.some((w) => full.has(w));
};

const job = (r: any) => r?.contact_data?.contact_current_experiences?.[0] ?? {};

/** The search row that is this person, "several" when more than one could be, undefined when none is. */
export function matchPerson(rows: any[], q: PersonQuery): any | 'several' | undefined {
  const hits = rows.filter((r) => samePerson(q, r) && (q.domain ? companyDomain(job(r).company_domain) === q.domain : plainCompany(job(r).company_name) === plainCompany(q.company)));
  // LeadOcean holds several records of some people; they share the group id.
  const people = new Set(hits.map((h) => String(h?.meta?.source_ids?.person_group_id ?? h?.meta?.source_ids?.person_id)));
  return people.size > 1 ? 'several' : hits[0];
}

/** One person: by LinkedIn profile, then by e-mail address, then by name and company. A step that finds nobody is free. */
export async function findPerson(f: FetchLike, key: string, q: PersonQuery, reveal: boolean): Promise<Lookup<any>> {
  let credits = 0;
  const enrich = async (id: Record<string, string>) => {
    const r = await leadoceanCall(f, key, 'POST', '/people/enrich', { ...id, reveal_email: reveal });
    if (r) credits += cost(r);
    return r?.data;
  };
  if (q.linkedin) {
    const hit = await enrich({ linkedin_url: `https://www.linkedin.com/in/${encodeURIComponent(q.linkedin)}` });
    if (hit && nameFits(q, hit)) return { hit, credits };
  }
  if (q.email && !sharedMailbox(q.email)) {
    const hit = await enrich({ email: q.email });
    if (hit && nameFits(q, hit)) return { hit, credits };
  }
  if (!q.first_name || !q.last_name || !(q.domain || q.company)) return { hit: undefined, credits };
  const r = await leadoceanCall(f, key, 'POST', '/people/search', {
    q: `${q.first_name} ${q.last_name}`,
    ...(q.domain ? { domain: [q.domain] } : { companyName: [plainCompany(q.company)] }),
    emailStatus: EVERY_STATUS,
    limit: ROWS,
  });
  if (r) credits += cost(r);
  const row = matchPerson(Array.isArray(r?.data) ? r.data : [], q);
  if (!row || row === 'several') return { hit: row, credits };
  const id = String(row.meta?.source_ids?.person_id ?? '');
  if (!id) return { hit: row, credits };
  let hit: any;
  try {
    hit = await enrich({ person_id: id });
  } catch (e) {
    // The row is already paid for: what it says is kept, and the page says what went wrong.
    if (e instanceof HttpError) return { hit: { ...row, warning: e.message }, credits };
    throw e;
  }
  return { hit: hit && samePerson(q, hit) ? hit : row, credits };
}

export function matchCompany(rows: any[], q: { name: string; city: string }): any | 'several' | undefined {
  const hits = rows.filter((r) => !!plainCompany(q.name) && plainCompany(r?.company_data?.company_name) === plainCompany(q.name));
  if (hits.length < 2) return hits[0];
  const here = hits.filter((r) => !!plain(q.city) && plain(r.company_data?.company_primary_address?.city) === plain(q.city));
  return here.length === 1 ? here[0] : 'several';
}

/** One company: by domain, then by LinkedIn page, and only without either by name (counted first, which is free). */
export async function findCompany(f: FetchLike, key: string, q: { domain: string; linkedin: string; name: string; city: string }): Promise<Lookup<any>> {
  for (const id of [q.domain && { domain: q.domain }, q.linkedin && { linkedin_url: q.linkedin }]) {
    if (!id) continue;
    const r = await leadoceanCall(f, key, 'POST', '/companies/enrich', id);
    if (r) return { hit: r.data, credits: cost(r) };
  }
  if (q.domain || q.linkedin || !plainCompany(q.name)) return { hit: undefined, credits: 0 };
  let credits = 0;
  // Square brackets ask for exactly this name, without them the words may be part of a longer one ("Berg Roofing" + "Inc.").
  for (const name of [`[${q.name.replace(/[[\]]/g, ' ').trim()}]`, plainCompany(q.name)]) {
    for (const where of [{}, ...(q.city ? [{ hqCity: [q.city] }] : [])]) {
      const body = { name: [name], ...where };
      const n = Number((await leadoceanCall(f, key, 'POST', '/companies/search', { ...body, count: true, limit: 1 }))?.meta?.total ?? 0);
      if (!n) break;
      if (n > ROWS) {
        // Too many to look at: narrowed down by town if there is one, otherwise nobody can tell which it is.
        if ('hqCity' in where || !q.city) return { hit: 'several', credits };
        continue;
      }
      const r = await leadoceanCall(f, key, 'POST', '/companies/search', { ...body, limit: n });
      credits += cost(r);
      const hit = matchCompany(Array.isArray(r?.data) ? r.data : [], q);
      if (hit) return { hit, credits };
      break;
    }
  }
  return { hit: undefined, credits };
}
