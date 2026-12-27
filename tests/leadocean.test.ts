import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers.js';
import { countryName, leadoceanError, linkedinUser, matchCompany, matchPerson, nice, ownDomain, pickEmail, pickPhone, samePerson } from '../server/services/leadocean.js';

/** LeadOcean: the sealed key and "Enrich Data" on contacts and companies. No test calls the real service. */
const KEY = 'not-a-real-key-WXYZ';
let t: Awaited<ReturnType<typeof startTestApp>>;
let calls: { path: string; body: any; key: string }[] = [];
let answers: Record<string, any> = {};
let during: (() => unknown) | undefined;

const row = (id = '1', group = '1', domain = 'bergroofing.com') => ({
  profile_data: { profile_full_name: 'Anna Berg', profile_first_name: 'Anna', profile_last_name: 'Berg' },
  contact_data: { contact_current_experiences: [{ company_name: 'Berg Roofing LLC', company_domain: domain, job_title: 'owner' }] },
  meta: { source_ids: { person_id: id, person_group_id: group } },
});
const person = () => {
  const r: any = row();
  Object.assign(r.profile_data, { profile_url: 'https://www.linkedin.com/in/annaberg', profile_address: { city: 'austin', state: 'TX', country_code: 'US', country: 'US' } });
  r.contact_data.contact_emails = [
    { email: 'anna@home.example', type: 'personal', status: 'verified' },
    { email: 'old@bergroofing.com', type: 'work', status: 'invalid' },
    { email: 'Anna@BergRoofing.com', type: 'work', status: 'verified' },
  ];
  r.contact_data.contact_phones = [{ phone: '+15125550100', dnc: true }, { phone: '+15125550111', type: 'mobile', dnc: null }];
  return r;
};
const company = (name = 'Berg Roofing', city = 'Austin') => ({
  company_data: {
    company_name: name, company_domain: 'bergroofing.com', company_description: 'Roofs.', company_web_address: { url: 'https://bergroofing.com/deep/page' },
    company_social_links: { linkedin: { url: 'https://www.linkedin.com/company/bergroofing' } }, company_employees: { number_of_employees: 34, number_of_employees_code: '11-50' },
    company_industries: [{ name3: 'Construction' }], company_primary_address: { city, state: 'Texas', postal_code: '78701', country_code: 'US', country: 'US' },
  },
});
const ok = (data: any, meta: any = {}) => ({ success: true, data, meta: { credits: Array.isArray(data) ? data.length : 1, ...meta } });
const none = { http: 404, body: { success: false, error: { message: 'No person for this key' } } };

beforeAll(async () => {
  t = await startTestApp();
  await t.setup();
  t.app.services.leadoceanFetch = async (url: string, init: any) => {
    const path = url.replace('https://api.leadocean.io/v1', '');
    const body = init.body ? JSON.parse(init.body) : undefined;
    calls.push({ path, body, key: init.headers['x-api-key'] });
    await during?.();
    const x = answers[path] ?? none;
    const a = typeof x === 'function' ? x(body) : x;
    return new Response(JSON.stringify(a.body ?? a), { status: a.http ?? 200 });
  };
});
afterAll(() => t?.close());
beforeEach(() => {
  calls = [];
  during = undefined;
  answers = {
    '/account': ok({ account: { plan: 'solo' }, key: { scopes: ['enrich', 'search'] }, records: { used: 5, ceiling: null } }),
    '/people/search': ok([row('1'), row('2')]),
    '/people/enrich': ok(person()),
    '/companies/enrich': ok(company()),
  };
});
let n = 0;
const contact = async (b: Record<string, unknown> = {}) => (await t.api.post('/api/contacts', { first_name: 'Anna', last_name: 'Berg', source: `t${n++}`, ...b })).data;
const enrich = (c: any, b: any = {}) => t.api.post(`/api/contacts/${c.id}/enrich`, b);
const paths = () => calls.map((c) => c.path);
const drop = async (...cs: any[]) => { for (const c of cs) await t.api.del(`/api/contacts/${c.id}`); };

describe('the key', () => {
  it('refuses a lookup before a key is saved', async () => {
    const c = await contact({ website: 'https://bergroofing.com' });
    expect((await enrich(c)).status).toBe(409);
    expect(calls).toEqual([]);
    await drop(c);
  });
  it('is checked first: a refused key is not saved and does not sign the user out', async () => {
    answers['/account'] = { http: 401, body: { success: false, error: { message: 'Invalid API key' } } };
    expect((await t.api.put('/api/agency/leadocean', { api_key: KEY })).status).toBe(502);
    answers['/account'] = ok({ key: { scopes: ['search'] } });
    expect((await t.api.put('/api/agency/leadocean', { api_key: KEY })).status).toBe(400);
    expect((await t.api.get('/api/leadocean/status')).data).toEqual({ configured: false });
  });
  it('is stored sealed, never returned, and tested without using a record', async () => {
    const r = await t.api.put('/api/agency/leadocean', { api_key: KEY });
    expect(r.data).toMatchObject({ configured: true, hint: '…WXYZ' });
    expect((await t.api.post('/api/agency/leadocean/test', {})).data).toMatchObject({ ok: true, plan: 'solo', used: 5, limit: null });
    expect(paths()).toEqual(['/account', '/account']);
    expect(calls[0].key).toBe(KEY);
    expect(JSON.stringify([r.data, (await t.api.get('/api/agency/leadocean')).data, (await t.api.get('/api/leadocean/status')).data])).not.toContain(KEY);
    expect(String(t.app.db.get<any>(`SELECT value FROM agency_settings WHERE key = 'leadocean'`)!.value)).not.toContain(KEY);
  });
});

describe('contact', () => {
  it('finds by name and company, fills empty fields only, leaves the phone out, and can be undone', async () => {
    const c = await contact({ website: 'https://bergroofing.com', country: 'USA' });
    const r = await enrich(c);
    expect(r.status).toBe(200);
    expect(paths()).toEqual(['/people/search', '/people/enrich']);
    expect(calls[0].body).toMatchObject({ q: 'Anna Berg', domain: ['bergroofing.com'], limit: 5 });
    expect(calls[1].body).toEqual({ person_id: '1', reveal_email: true });
    expect(r.data.record).toMatchObject({ email: 'anna@bergroofing.com', company: 'Berg Roofing LLC', website: 'https://bergroofing.com', city: 'Austin', country: 'USA', phone: '' });
    expect(r.data.filled.map((x: any) => x.key).sort()).toEqual(['city', 'company', 'email']);
    expect(r.data.found).toEqual([{ key: 'job', value: 'Owner' }, { key: 'linkedin', value: 'https://www.linkedin.com/in/annaberg' }]);
    expect(r.data.credits).toBe(3);
    expect(JSON.stringify(r.data)).not.toContain('5550111');
    expect((await t.api.get(`/api/contacts/${c.id}`)).data.activities.some((a: any) => a.type === 'contact.enriched')).toBe(true);
    expect(t.app.db.get<any>('SELECT COUNT(*) AS n FROM undo_entries WHERE entity_id = ?', c.id)!.n).toBe(1);
    await drop(c);
  });

  it('uses the profile, then the e-mail address, and adds the phone only when asked', async () => {
    await t.api.post('/api/custom-fields', { label: 'LinkedIn', type: 'text' });
    const f = (await t.api.get('/api/custom-fields')).data.find((x: any) => /linkedin/i.test(x.label));
    const c = await contact({ email: 'anna@bergroofing.com', company: 'Berg', website: 'https://bergroofing.com', city: 'Austin', country: 'USA', custom: { [f.key]: 'https://linkedin.com/in/AnnaBerg/' } });
    expect((await enrich(c)).status).toBe(400);
    expect(calls).toEqual([]);
    answers['/people/enrich'] = (b: any) => (b.email ? ok(person()) : none);
    const r = await enrich(c, { phone: true });
    expect(calls.map((x) => x.body)).toEqual([{ linkedin_url: 'https://www.linkedin.com/in/annaberg', reveal_email: true }, { email: 'anna@bergroofing.com', reveal_email: true }]);
    expect(r.data.filled).toEqual([{ key: 'phone', value: '+15125550111' }]);
    expect(r.data.notes).toEqual(['phone_check']);
    expect(r.data.credits).toBe(1);
    await drop(c);
  });

  it('does not ask for addresses and numbers it would not use', async () => {
    const c = await contact({ email: 'anna@bergroofing.com' });
    await enrich(c);
    expect(calls[0].body).toEqual({ email: 'anna@bergroofing.com', reveal_email: false });
    await drop(c);
  });

  it('does not overwrite what somebody typed while the lookup ran', async () => {
    const c = await contact({ website: 'https://bergroofing.com' });
    during = () => t.app.db.run(`UPDATE contacts SET email = 'typed@bergroofing.com' WHERE id = ?`, c.id);
    expect((await enrich(c)).data.record.email).toBe('typed@bergroofing.com');
    await drop(c);
  });

  it('fills nothing for a namesake elsewhere, two candidates, another person behind the address, or too little to go on', async () => {
    const c = await contact({ website: 'https://bergroofing.com' });
    answers['/people/search'] = ok([row('1', '1', 'other.com')]);
    expect((await enrich(c)).status).toBe(404);
    answers['/people/search'] = ok([row('1', '1'), row('2', '2')]);
    expect((await enrich(c)).status).toBe(422);
    const other = await contact({ first_name: 'Karl', last_name: 'Otto', email: 'karl@gmail.com' });
    expect((await enrich(other)).status).toBe(404);
    calls = [];
    const bare = await contact({ email: 'info@gmail.com' });
    expect((await enrich(bare)).status).toBe(400);
    expect(calls).toEqual([]);
    expect((await t.api.get(`/api/contacts/${c.id}`)).data.email).toBe('');
    await drop(c, other, bare);
  });

  it('leaves company, job and foreign addresses out when the person works elsewhere now', async () => {
    const c = await contact({ website: 'https://old-employer.com', email: 'anna.b@gmail.com' });
    const r = await enrich(c);
    expect(r.data.notes).toContain('other_company');
    expect(r.data.record.company).toBe('');
    expect(r.data.found.map((x: any) => x.key)).not.toContain('job');
    await drop(c);
  });

  it('does not mix a town into an address that is already there', async () => {
    const c = await contact({ website: 'https://bergroofing.com', address: '5 Elm St' });
    const r = await enrich(c);
    expect(r.data.record).toMatchObject({ address: '5 Elm St', city: '' });
    expect(r.data.notes).toContain('other_address');
    await drop(c);
  });

  it('says when the records are used up, and keeps what was found before that', async () => {
    const c = await contact({ website: 'https://bergroofing.com' });
    answers['/people/enrich'] = { http: 402, body: { success: false, error: { message: 'Records spent' } } };
    const part = await enrich(c);
    expect(part.status).toBe(200);
    expect(part.data.warning).toContain('Kontingent');
    expect(part.data.notes).not.toContain('email_not_found');
    expect(part.data.record.company).toBe('Berg Roofing LLC');
    answers['/people/search'] = answers['/people/enrich'];
    expect((await enrich(c)).status).toBe(402);
    await drop(c);
  });

  it('does not give two contacts the same e-mail', async () => {
    const a = await contact({ email: 'anna@bergroofing.com' });
    const c = (await t.api.post('/api/contacts', { first_name: 'Anna', last_name: 'Berg', phone: '+15125550199', website: 'https://bergroofing.com' })).data;
    expect(c.id).not.toBe(a.id);
    const r = await enrich(c);
    expect(r.data.notes).toContain('email_in_use');
    expect(r.data.record.email).toBe('');
    await drop(a, c);
  });

  it('pays once for a double click', async () => {
    const c = await contact({ website: 'https://bergroofing.com' });
    during = () => new Promise((done) => setTimeout(done, 150));
    const r = await Promise.all([enrich(c), enrich(c)]);
    expect(r.map((x) => x.status).sort()).toEqual([200, 409]);
    expect(calls.length).toBe(2);
    await drop(c);
  });
});

describe('company', () => {
  const make = async (b: Record<string, unknown>) => {
    t.app.db.run('DELETE FROM companies');
    return (await t.api.post('/api/companies', b)).data;
  };
  const go = (c: any) => t.api.post(`/api/companies/${c.id}/enrich`, {});
  const search = (total: number, rows: any[]) => (b: any) => (b.count ? ok([], { total, credits: 0 }) : ok(rows));

  it('fills empty fields by domain and leaves the others alone', async () => {
    const c = await make({ name: 'Berg', domain: 'bergroofing.com', industry: 'Roofing' });
    const r = await go(c);
    expect(r.status).toBe(200);
    expect(calls.map((x) => [x.path, x.body])).toEqual([['/companies/enrich', { domain: 'bergroofing.com' }]]);
    expect(r.data.record).toMatchObject({ name: 'Berg', industry: 'Roofing', size: '11-50', website: 'https://bergroofing.com', city: 'Austin', postal_code: '78701', country: 'United States', description: 'Roofs.' });
    expect(r.data.filled.map((x: any) => x.key)).not.toContain('industry');
    expect(r.data.credits).toBe(1);
    expect(t.app.db.get<any>('SELECT COUNT(*) AS n FROM undo_entries WHERE entity_id = ?', c.id)!.n).toBe(1);
  });
  it('does not mix two addresses', async () => {
    const r = await go(await make({ name: 'Berg', domain: 'bergroofing.com', city: 'Dallas' }));
    expect(r.data.record).toMatchObject({ city: 'Dallas', postal_code: '' });
    expect(r.data.notes).toContain('other_address');
  });
  it('searches by name only without a domain, and counts first', async () => {
    answers['/companies/search'] = search(1, [company()]);
    const r = await go(await make({ name: 'Berg Roofing, Inc.' }));
    expect(calls.map((x) => x.body)).toEqual([{ name: ['[Berg Roofing, Inc.]'], count: true, limit: 1 }, { name: ['[Berg Roofing, Inc.]'], limit: 1 }]);
    expect(r.data.record.domain).toBe('bergroofing.com');
    expect(r.data.notes).toEqual(['name_only']);
  });
  it('pays nothing when the name is too common', async () => {
    answers['/companies/search'] = search(600, []);
    expect((await go(await make({ name: 'Apex' }))).status).toBe(422);
    expect(calls.every((x) => x.body.count)).toBe(true);
  });
  it('says so when nothing is found', async () => {
    answers['/companies/search'] = search(0, []);
    expect((await go(await make({ name: 'Nobody Knows Inc' }))).status).toBe(404);
  });
});

describe('matching', () => {
  it('compares names, domains and profiles', () => {
    const hit = (profile_full_name: string) => ({ profile_data: { profile_full_name } });
    expect(samePerson({ first_name: 'Ana', last_name: 'Pérez' }, hit('Ana M. Perez'))).toBe(true);
    expect(samePerson({ first_name: 'Ana', last_name: 'Perez' }, hit('Anabel Perez'))).toBe(false);
    expect(linkedinUser('https://www.linkedin.com/in/Ana-P/?x=1')).toBe('ana-p');
    expect(linkedinUser('https://www.linkedin.com/company/x')).toBe('');
    expect(ownDomain('a@gmail.com')).toBe('');
    expect(ownDomain('https://facebook.com/berg')).toBe('');
    const a = row();
    expect(matchPerson([a], { first_name: 'Anna', last_name: 'Berg', linkedin: '', email: '', domain: '', company: 'Berg Roofing' })).toBe(a);
    const [x, y] = [company(), company('Berg Roofing', 'Dallas')];
    expect(matchCompany([x, y], { name: 'Berg Roofing, Inc.', city: '' })).toBe('several');
    expect(matchCompany([x, y], { name: 'Berg Roofing, Inc.', city: 'dallas' })).toBe(y);
  });
  it('takes only usable numbers and work addresses', () => {
    expect(pickPhone([{ phone: '512-555-0100' }, { phone: '+15125550100', dnc: true }])).toBe('');
    expect(pickPhone(null)).toBe('');
    const list = person().contact_data.contact_emails;
    expect(pickEmail(list, '', false)).toBe('anna@bergroofing.com');
    expect(pickEmail(list, 'other.com', true)).toBe('');
  });
  it('writes lower-case values and country codes properly', () => {
    expect(nice('vp of sales')).toBe('VP of Sales');
    expect(nice('san francisco')).toBe('San Francisco');
    expect(nice('eBay')).toBe('eBay');
    expect(countryName({ country_code: 'US', country: 'US' })).toBe('United States');
    expect(countryName(undefined)).toBe('');
  });
  it('reads the usual refusals', () => {
    expect([402, 429, 401, 403, 503, 500].map((x) => leadoceanError(x, null).status)).toEqual([402, 429, 502, 502, 502, 502]);
  });
});
