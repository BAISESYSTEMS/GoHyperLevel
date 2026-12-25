import type { Module } from '../core/app.js';
import { HttpError, bad, notFound, str, type Ctx } from '../core/http.js';
import { normalizePhone, now } from '../core/util.js';
import { contactName, getContact, logActivity } from '../services/contacts.js';
import { COMPANY_SIZES, companyDomain } from '../services/objects.js';
import { maskRow, resolve, type Entity } from '../services/record-access.js';
import {
  cleanUrl,
  clearLeadocean,
  countryName,
  findCompany,
  findPerson,
  leadoceanAccount,
  leadoceanOut,
  linkedinUser,
  nice,
  ownDomain,
  pickEmail,
  pickPhone,
  plain,
  plainCompany,
  readLeadocean,
  sharedMailbox,
  writeLeadocean,
  type FetchLike,
  type PersonQuery,
} from '../services/leadocean.js';
import { findCompanyByDomain, getCompany, updateCompany } from './companies.js';

/**
 * "Enrich Data" on a contact and on a company (docs/integrations.md#leadocean): looks the record up in LeadOcean and fills in fields
 * that are still empty. Nothing that is already there is ever changed, a doubtful match fills nothing, and a phone number is only taken
 * over when it was asked for. One record per call.
 */

interface Filled {
  /** Column, or `custom.<key>`. */
  key: string;
  /** Name of a custom field (standard fields are named by the page). */
  label?: string;
  value: string;
}
type Note = 'phone_not_found' | 'phone_check' | 'email_not_found' | 'email_in_use' | 'other_company' | 'name_only' | 'domain_in_use' | 'other_address';

const empty = (v: unknown) => v === null || v === undefined || String(v).trim() === '';
const s = (v: unknown, max = 200) => (typeof v === 'string' || typeof v === 'number' ? String(v).trim().slice(0, max) : '');

const JOB_KEYS = new Set(['job title', 'jobtitle', 'title', 'position', 'role', 'job', 'berufsbezeichnung', 'jobtitel', 'funktion']);
const TEXTY = new Set(['text', 'textarea', 'url']);
const isLinkedin = (f: { key: string; label: string }) => /linked\s*in/.test(`${plain(f.key)} ${plain(f.label)}`);
const isJob = (f: { key: string; label: string }) => JOB_KEYS.has(plain(f.key)) || JOB_KEYS.has(plain(f.label));

/** "10001+" → "1000+", "51-200" stays. */
const sizeRange = (v: unknown): string => {
  const x = s(v).replace(/\s|,/g, '');
  return COMPANY_SIZES.includes(x) ? x : Number.parseInt(x, 10) > 1000 ? '1000+' : '';
};
const ADDRESS = ['address', 'postal_code', 'city', 'country'];
/** Two different places? "US" and "United States" cannot be compared and count as the same. */
const otherPlace = (k: string, a: unknown, b: unknown): boolean => {
  const [x, y] = [plain(a), plain(b)];
  if (k === 'postal_code') return x.split(' ')[0] !== y.split(' ')[0];
  if (k !== 'city' && (x.length < 4) !== (y.length < 4)) return false;
  return x !== y;
};

export const leadoceanModule: Module = {
  name: 'leadocean',
  register(app) {
    const { db, router } = app;
    const http = (): FetchLike => app.services.leadoceanFetch ?? ((u: string, i?: any) => fetch(u, i));
    const running = new Set<string>();

    // --- agency: the key ------------------------------------------------------------------------------------------------
    router.get('/api/agency/leadocean', 'admin', () => leadoceanOut(readLeadocean(app)));
    /** Checked before it is saved: the account call costs nothing. */
    router.put('/api/agency/leadocean', 'admin', async (ctx) => {
      const key = str(ctx.body?.api_key, 'API-Schlüssel', { required: true, max: 500 });
      if (/[^\x21-\x7e]/.test(key)) throw bad('Der API-Schlüssel enthält ungültige Zeichen');
      await leadoceanAccount(http(), key);
      writeLeadocean(app, key);
      return leadoceanOut(readLeadocean(app));
    });
    router.delete('/api/agency/leadocean', 'admin', () => {
      clearLeadocean(app);
      return { ok: true };
    });
    router.post('/api/agency/leadocean/test', 'admin', async () => ({ ok: true, ...(await leadoceanAccount(http(), keyOrFail())) }));
    /** For the button on the record pages. */
    router.get('/api/leadocean/status', 'location', () => ({ configured: !!readLeadocean(app) }));

    const keyOrFail = () => {
      const c = readLeadocean(app);
      if (!c) throw new HttpError(409, 'LeadOcean ist noch nicht verbunden. Ein Agentur-Admin hinterlegt den API-Schlüssel unter Agentur → Integrationen → Einrichtung.');
      return c.apiKey;
    };

    /** One lookup per record at a time: a double click must not pay twice. */
    const once = async <T>(ctx: Ctx, fn: () => Promise<T>): Promise<T> => {
      if (ctx.scope === 'read') throw new HttpError(403, 'Dieser Schlüssel darf nur lesen');
      const k = `${ctx.locationId}:${ctx.params.id}`;
      if (running.has(k)) throw new HttpError(409, 'Für diesen Eintrag läuft schon eine Abfrage');
      running.add(k);
      try {
        return await fn();
      } finally {
        running.delete(k);
      }
    };

    /** Fields this person may not see are neither filled nor named in the answer. */
    const visible = (ctx: Ctx, e: Entity) => {
      const hidden = resolve(app, ctx)?.hidden[e] ?? new Set<string>();
      const address = new Set(ADDRESS);
      return (k: string) => !(hidden.has(k) || (address.has(k) && hidden.has('address')) || (k.startsWith('custom.') && hidden.has('custom')));
    };
    /** The undo entry compares with the record as it is now, not as it was before the lookup began. */
    const snapshot = (ctx: Ctx) => app.services.undo?.before?.(ctx);

    // --- contact ----------------------------------------------------------------------------------------------------------
    router.post('/api/contacts/:id/enrich', 'location', (ctx) =>
      once(ctx, async () => {
        const loc = ctx.locationId;
        const c = getContact(app, loc, ctx.params.id) as any;
        if (!c) throw notFound('Kontakt nicht gefunden');
        const key = keyOrFail();
        const f = http();
        const wantPhone = ctx.body?.phone === true;
        const see = visible(ctx, 'contacts');

        const defs = db.all<any>('SELECT key, label, type FROM custom_fields WHERE location_id = ? ORDER BY position, label', loc).filter((d) => TEXTY.has(d.type));
        const liField = defs.find(isLinkedin);
        const jobField = defs.find((d) => isJob(d) && d !== liField);
        const primaryId = app.services.associations?.primary?.(loc, { type: 'contact', id: c.id }, 'company');
        const primary = primaryId ? getCompany(app, loc, primaryId) : undefined;

        const q: PersonQuery = {
          first_name: s(c.first_name),
          last_name: s(c.last_name),
          linkedin: linkedinUser(liField && c.custom?.[liField.key]) || linkedinUser(c.website),
          email: s(c.email, 254).toLowerCase(),
          domain: ownDomain(primary?.domain) || ownDomain(c.website) || ownDomain(c.email),
          company: s(c.company) || s(primary?.name),
        };
        const named = !!plain(q.first_name) && !!plain(q.last_name);
        if (!q.linkedin && !(q.email && !sharedMailbox(q.email)) && !(named && (q.domain || q.company))) throw bad('Zum Suchen braucht LeadOcean die E-Mail-Adresse oder das LinkedIn-Profil der Person, oder Vor- und Nachnamen mit Firma oder Webseite.');

        const open = (k: string) => see(k) && (k.startsWith('custom.') ? empty(c.custom?.[k.slice(7)]) : empty(c[k]));
        const other = ['first_name', 'last_name', 'email', 'company', 'website', 'city', 'country', ...[jobField, liField].filter(Boolean).map((d) => `custom.${d.key}`)].filter(open);
        const phoneOpen = wantPhone && open('phone');
        if (!other.length && !phoneOpen) throw bad('Hier ist nichts mehr zu ergänzen: Alle Felder, die LeadOcean füllen kann, sind schon ausgefüllt.');

        const got: Record<string, string> = {};
        const notes = new Set<Note>();
        const { hit, credits } = await findPerson(f, key, q, open('email') || phoneOpen);
        if (hit === 'several') throw new HttpError(422, 'LeadOcean kennt mehrere passende Personen. Es wurde nichts geändert. Mit E-Mail-Adresse oder LinkedIn-Profil am Kontakt ist die Suche eindeutig.');
        if (!hit) throw new HttpError(404, 'LeadOcean hat zu diesem Kontakt nichts gefunden. Es wurde nichts geändert.');
        const warning = s(hit.warning, 400);
        const p = hit.profile_data ?? {};
        const work = hit.contact_data?.contact_current_experiences?.[0] ?? {};
        const hitDomain = ownDomain(work.company_domain);
        const elsewhere = q.domain && hitDomain ? hitDomain !== q.domain : !!q.company && !!work.company_name && plainCompany(work.company_name) !== plainCompany(q.company);
        got.first_name = nice(p.profile_first_name);
        got.last_name = nice(p.profile_last_name);
        got.city = nice(p.profile_address?.city);
        got.country = countryName(p.profile_address);
        if (elsewhere) notes.add('other_company');
        else {
          got.company = nice(work.company_name);
          got.website = hitDomain && `https://${hitDomain}`;
          got.job = nice(work.job_title);
        }
        if (linkedinUser(p.profile_url)) got.linkedin = cleanUrl(p.profile_url);
        // Without the full record (see `warning`) nobody knows whether there is an address or a number.
        if (open('email') && !warning) {
          const email = pickEmail(hit.contact_data?.contact_emails, q.domain || hitDomain, !!elsewhere);
          if (!email) notes.add('email_not_found');
          else if (db.get('SELECT 1 AS x FROM contacts WHERE location_id = ? AND email = ? COLLATE NOCASE AND id <> ?', loc, email, c.id)) notes.add('email_in_use');
          else got.email = email;
        }
        if (phoneOpen && !warning) {
          got.phone = normalizePhone(pickPhone(hit.contact_data?.contact_phones));
          notes.add(got.phone ? 'phone_check' : 'phone_not_found');
        }

        // The lookups took a while: only what is empty in the record as it is now gets filled.
        const cur = getContact(app, loc, c.id) as any;
        if (!cur) throw notFound('Kontakt nicht gefunden');
        const filled: Filled[] = [];
        const found: Filled[] = [];
        const patch: Record<string, any> = {};
        // The town belongs to the address: with a street or another place already there, theirs is not mixed in.
        const PLACE = ['city', 'country'];
        const otherTown = PLACE.some((k) => !empty(cur[k]) && !!got[k] && otherPlace(k, cur[k], got[k]));
        const clash = otherTown || !empty(cur.address) || !empty(cur.postal_code);
        if (clash && PLACE.some((k) => got[k] && see(k) && empty(cur[k]))) notes.add('other_address');
        for (const k of ['first_name', 'last_name', 'email', 'phone', 'company', 'website', 'city', 'country']) {
          if (!got[k] || !see(k) || !empty(cur[k]) || (clash && ADDRESS.includes(k))) continue;
          patch[k] = got[k];
          filled.push({ key: k, value: got[k] });
        }
        const custom: Record<string, string> = {};
        for (const [k, def] of [['job', jobField], ['linkedin', liField]] as const) {
          if (!got[k]) continue;
          if (!def) found.push({ key: k, value: got[k] });
          else if (see(`custom.${def.key}`) && empty(cur.custom?.[def.key])) {
            custom[def.key] = got[k];
            filled.push({ key: `custom.${def.key}`, label: def.label, value: got[k] });
          }
        }
        if (filled.length) {
          if (Object.keys(custom).length) patch.custom = { ...cur.custom, ...custom };
          patch.updated_at = now();
          snapshot(ctx);
          db.update('contacts', cur.id, patch);
        }
        const extra = found.map((x) => x.value).join(' · ');
        if (filled.length || extra) logActivity(app, loc, cur.id, 'contact.enriched', `LeadOcean: ${filled.length} Felder ergänzt${extra ? ` (${extra})` : ''}`, { fields: filled.map((x) => x.key) });
        const contact = getContact(app, loc, cur.id)! as any;
        if (filled.length) app.events.emit(loc, 'contact.updated', { contactId: cur.id, contact, changed: Object.keys(patch), previous: cur });
        const fresh = getContact(app, loc, cur.id)! as any;
        return { filled, found, notes: [...notes], warning, credits, record: maskRow(resolve(app, ctx), 'contacts', { ...fresh, name: contactName(fresh) }) };
      }),
    );

    // --- company ----------------------------------------------------------------------------------------------------------
    router.post('/api/companies/:id/enrich', 'location', (ctx) =>
      once(ctx, async () => {
        const loc = ctx.locationId;
        const c = getCompany(app, loc, ctx.params.id);
        if (!c) throw notFound('Firma nicht gefunden');
        const key = keyOrFail();
        const f = http();
        const see = visible(ctx, 'companies');
        const liField = (app.services.objectSchema.defs(loc, 'company') as any[]).filter((d) => TEXTY.has(d.type)).find(isLinkedin);
        const open = (k: string) => see(k) && (k.startsWith('custom.') ? empty(c.custom?.[k.slice(7)]) : empty(c[k]));
        const todo = ['domain', 'industry', 'size', 'website', 'postal_code', 'city', 'country', 'description', ...(liField ? [`custom.${liField.key}`] : [])].filter(open);
        if (!todo.length) throw bad('Hier ist nichts mehr zu ergänzen: Alle Felder, die LeadOcean füllen kann, sind schon ausgefüllt.');

        const page = [liField && c.custom?.[liField.key], c.website].map(cleanUrl).find((u) => /linkedin\.com\/company\//i.test(u)) ?? '';
        const q = { domain: ownDomain(c.domain) || ownDomain(c.website), linkedin: page, name: s(c.name), city: s(c.city) };
        const { hit, credits } = await findCompany(f, key, q);
        if (hit === 'several') throw new HttpError(422, 'LeadOcean kennt mehrere passende Firmen. Es wurde nichts geändert. Mit der Domain an der Firma ist die Suche eindeutig.');
        if (!hit) throw new HttpError(404, 'LeadOcean hat zu dieser Firma nichts gefunden. Es wurde nichts geändert.');
        const notes = new Set<Note>();
        if (!q.domain && !q.linkedin) notes.add('name_only');

        const d = hit.company_data ?? {};
        const a = d.company_primary_address ?? {};
        const count = Number(d.company_employees?.number_of_employees);
        const domain = ownDomain(d.company_domain);
        const got: Record<string, string> = {
          domain,
          industry: nice(d.company_industries?.[0]?.name3) || nice(d.company_industries?.[0]?.name2),
          size: Number.isInteger(count) && count > 0 ? String(count) : sizeRange(d.company_employees?.number_of_employees_code),
          website: domain ? `https://${domain}` : cleanUrl(d.company_web_address?.url),
          postal_code: s(a.postal_code),
          city: nice(a.city),
          country: countryName(a),
          description: s(d.company_description, 5000),
        };
        const cur = getCompany(app, loc, c.id);
        if (!cur) throw notFound('Firma nicht gefunden');
        if (got.domain && empty(cur.domain)) {
          const dup = findCompanyByDomain(app, loc, companyDomain(got.domain));
          if (dup && dup.id !== cur.id) {
            notes.add('domain_in_use');
            delete got.domain;
          }
        }
        // An address is taken as a whole or not at all: half of theirs next to half of ours would be a place that does not exist.
        const clash = ADDRESS.some((k) => !empty(cur[k]) && !!got[k] && otherPlace(k, cur[k], got[k])) || (!empty(cur.address) && empty(cur.city) && empty(cur.postal_code));
        if (clash && ADDRESS.some((k) => got[k] && see(k) && empty(cur[k]))) notes.add('other_address');
        const input: Record<string, any> = {};
        for (const [k, v] of Object.entries(got)) if (v && see(k) && empty(cur[k]) && !(clash && ADDRESS.includes(k))) input[k] = v;
        const li = cleanUrl(d.company_social_links?.linkedin?.url);
        const found: Filled[] = [];
        if (li && liField && see(`custom.${liField.key}`) && empty(cur.custom?.[liField.key])) input.custom = { [liField.key]: li };
        else if (li && !liField) found.push({ key: 'linkedin', value: li });
        let company = cur;
        if (Object.keys(input).length) {
          snapshot(ctx);
          company = updateCompany(app, loc, cur.id, input, { userId: ctx.user?.id ?? null, source: 'LeadOcean' });
        }
        const filled: Filled[] = Object.keys(input)
          .filter((k) => k !== 'custom' && !empty(company[k]))
          .map((k) => ({ key: k, value: String(company[k]).slice(0, 300) }));
        if (input.custom) filled.push({ key: `custom.${liField.key}`, label: liField.label, value: li });
        return { filled, found, notes: [...notes], warning: '', credits, record: maskRow(resolve(app, ctx), 'companies', company) };
      }),
    );
  },
};
