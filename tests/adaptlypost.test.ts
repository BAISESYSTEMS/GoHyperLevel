import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers.js';
import { setAdaptlyFetch, uploadMedia, adaptly, PLATFORM_OF } from '../server/services/adaptlypost.js';

/** A tiny fake AdaptlyPost: records calls, checks the bearer key, answers like the public API. */
const KEY = 'adaptly_test_key';
const calls: { method: string; path: string; body: any; headers: Record<string, string> }[] = [];
const accounts = [
  { id: 'acc-x', platform: 'TWITTER', displayName: 'Malerei X', username: 'maler', avatarUrl: '', status: 'active' },
  { id: 'acc-li', platform: 'LINKEDIN', displayName: 'Malerei LinkedIn', username: null, avatarUrl: '', status: 'active' },
  { id: 'acc-yt', platform: 'YOUTUBE', displayName: 'Kanal', username: null, avatarUrl: '', status: 'active' },
  { id: 'acc-nostr', platform: 'REDDIT', displayName: 'Forum', username: null, avatarUrl: '', status: 'active' },
  { id: 'acc-off', platform: 'BLUESKY', displayName: 'Abgemeldet', username: null, avatarUrl: '', status: 'unauthorized' },
  { id: 'acc-fb', platform: 'FACEBOOK', displayName: 'Seite', username: '', avatarUrl: '', status: 'active', pageId: 'page-123' },
  { id: 'acc-agency', platform: 'TWITTER', displayName: 'Agentur X', username: 'agentur', avatarUrl: '', status: 'active' },
];
let permissions = ['accounts.read', 'posts.read', 'posts.draft', 'posts.schedule', 'posts.publish', 'media.upload'];
let failWith: { status: number; headers?: Record<string, string>; body?: any } | null = null;
const posts: any[] = [];
const uploaded: { uploadUrl: string; size: number; type: string | null }[] = [];

const json = (d: any, status = 200, headers: Record<string, string> = {}) => new Response(JSON.stringify(d), { status, headers: { 'content-type': 'application/json', ...headers } });
const fake = (async (input: any, init: any = {}) => {
  const u = new URL(String(input));
  const headers = Object.fromEntries(Object.entries(init.headers ?? {}).map(([k, v]) => [k.toLowerCase(), String(v)]));
  if (u.hostname === 'files.example.com') {
    const buf = init.body ? Buffer.from(await new Response(init.body).arrayBuffer()) : Buffer.alloc(0);
    uploaded.push({ uploadUrl: String(input), size: buf.length, type: headers['content-type'] ?? null });
    return new Response(null, { status: 200 });
  }
  if (u.hostname === 'media.example.com') return new Response(Buffer.from('fake-video-bytes'), { status: 200, headers: { 'content-type': 'video/mp4', 'content-length': '16' } });
  const path = u.pathname.replace('/post/api/v1', '');
  const body = init.body ? JSON.parse(init.body) : undefined;
  calls.push({ method: init.method ?? 'GET', path: path + u.search, body, headers });
  if (headers.authorization !== `Bearer ${KEY}`) return json({ statusCode: 401, message: 'Unauthorized' }, 401);
  if (failWith) return json(failWith.body ?? { statusCode: failWith.status, message: 'nope' }, failWith.status, failWith.headers);
  if (path === '/me') return json({ tokenType: 'api', workspace: { id: 'ws-1', requiresApproval: false }, role: { key: 'editor', name: 'Editor' }, permissions, can: { draft: true, schedule: true, publish: true } });
  if (path === '/social-accounts') return json({ accounts });
  if (path === '/upload-urls') return json({ urls: body.files.map((f: any, i: number) => ({ fileName: f.fileName, uploadUrl: `https://files.example.com/put/${i}`, publicUrl: `https://files.example.com/pub/${f.fileName}`, key: 'k', expiresAt: 'x' })) }, 201);
  if (path === '/social-posts' && init.method === 'POST') {
    const id = `post-${posts.length + 1}`;
    const platforms = (body.accountIds as string[]).map((a, i) => {
      const acc = accounts.find((x) => x.id === a)!;
      return { id: `e${posts.length + 1}-${i}`, platform: acc.platform, status: 'PENDING', connectionId: a, text: body.text, postUrl: null, publishedAt: null };
    });
    posts.push({ id, text: body.text, status: body.saveAsDraft ? 'DRAFT' : 'SCHEDULED', scheduledAt: body.scheduledAt ?? null, createdAt: new Date().toISOString(), platforms });
    return json({ postId: id, queuedPlatforms: platforms.map((p) => p.platform), skippedPlatforms: [], isScheduled: !!body.scheduledAt, scheduledAt: body.scheduledAt ?? null, awaitingApproval: false }, 201);
  }
  if (path === '/social-posts') return json({ posts, total: posts.length, hasMore: false });
  if (path.startsWith('/social-posts/') && (init.method ?? 'GET') === 'GET') {
    const p = posts.find((x) => x.id === path.slice(14));
    return p ? json(p) : json({ statusCode: 404, message: 'Not found' }, 404);
  }
  if (path.startsWith('/social-posts/') && init.method === 'DELETE') {
    const i = posts.findIndex((x) => x.id === path.slice(14));
    if (i >= 0) posts.splice(i, 1);
    return json({ deleted: true });
  }
  if (path === '/analytics/overview') return json({ views: { value: 120, previousValue: 100, deltaPercent: 20 }, likes: { value: 7, previousValue: 5, deltaPercent: 40 } });
  if (path === '/connect-links') return json({ url: 'https://post.example.com/connect/t', token: 't', startUrls: [{ platform: 'TWITTER', url: 'https://post.example.com/connect/t/twitter' }] }, 201);
  return json({ statusCode: 404, message: 'nope' }, 404);
}) as unknown as typeof fetch;

let t: Awaited<ReturnType<typeof startTestApp>>;
beforeAll(async () => {
  setAdaptlyFetch(fake);
  t = await startTestApp();
  await t.setup();
});
afterAll(async () => {
  await t.close();
});

describe('AdaptlyPost as the posting engine', () => {
  it('keeps Postiz as the default provider', async () => {
    const ag = (await t.api.get('/api/agency/social')).data;
    expect(ag.provider).toBe('postiz');
    expect(ag.adaptlypost.key_set).toBe(false);
    expect((await t.api.get('/api/social')).data).toMatchObject({ provider: 'postiz', configured: false });
  });

  it('checks the key on save with GET /me, sends workspace and bearer headers, and never returns the key', async () => {
    expect((await t.api.patch('/api/agency/social/adaptlypost', { workspace_id: 'ws-1' })).status).toBe(400);
    const bad = await t.api.patch('/api/agency/social/adaptlypost', { api_key: 'wrong_key' });
    expect(bad.status).toBe(502);
    expect(bad.data.error).toContain('API-Schlüssel ungültig');
    permissions = ['accounts.read', 'posts.read', 'posts.draft'];
    calls.length = 0;
    const r = await t.api.patch('/api/agency/social/adaptlypost', { api_key: KEY, workspace_id: 'ws-1' });
    expect(r.status).toBe(200);
    // Saving a working key without having picked a service selects AdaptlyPost (Postiz is not set up).
    expect(r.data).toMatchObject({ ok: true, key_set: true, workspace_id: 'ws-1', role: 'Editor', provider: 'adaptlypost' });
    expect(t.app.db.get('SELECT value FROM agency_settings WHERE key = ?', 'social_provider').value).toBe('"adaptlypost"');
    expect(r.data.missing).toEqual(['posts.schedule', 'posts.publish', 'media.upload']);
    expect(calls[0]).toMatchObject({ method: 'GET', path: '/me' });
    expect(calls[0].headers).toMatchObject({ authorization: `Bearer ${KEY}`, 'x-workspace-id': 'ws-1' });
    permissions = ['accounts.read', 'posts.read', 'posts.draft', 'posts.schedule', 'posts.publish', 'media.upload'];
    expect((await t.api.patch('/api/agency/social', { provider: 'nope' })).status).toBe(400);
    expect((await t.api.patch('/api/agency/social', { provider: 'adaptlypost' })).data.provider).toBe('adaptlypost');
    const ag = await t.api.get('/api/agency/social');
    expect(ag.data).toMatchObject({ provider: 'adaptlypost', connected: true, adaptlypost: { key_set: true, workspace_id: 'ws-1', missing: [] } });
    for (const body of [JSON.stringify(ag.data), JSON.stringify((await t.api.get('/api/social')).data), JSON.stringify(r.data)]) expect(body).not.toContain(KEY);
    // Sealed at rest: the stored value is not the plain key.
    const stored = t.app.db.get('SELECT value FROM agency_settings WHERE key = ?', 'adaptlypost').value;
    expect(stored).not.toContain(KEY);
  });

  it('keeps an explicit choice of a configured Postiz when the key is saved again', async () => {
    const put = (k: string, v: unknown) => t.app.db.run('INSERT INTO agency_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value', k, JSON.stringify(v));
    put('postiz', { url: 'https://postiz.example', api_key: 'pk' });
    put('social_provider', 'postiz');
    const r = await t.api.patch('/api/agency/social/adaptlypost', { api_key: KEY, workspace_id: 'ws-1' });
    expect(r.data).toMatchObject({ ok: true, provider: 'postiz' });
    // Postiz removed: the working key now selects AdaptlyPost again.
    t.app.db.run('DELETE FROM agency_settings WHERE key = ?', 'postiz');
    expect((await t.api.patch('/api/agency/social/adaptlypost', { api_key: KEY, workspace_id: 'ws-1' })).data.provider).toBe('adaptlypost');
  });

  it('lists the channels with mapped identifiers and marks unmappable ones unsupported', async () => {
    const list = (await t.api.get('/api/agency/social')).data.channels;
    expect(list).toHaveLength(7);
    expect(list.find((c: any) => c.id === 'acc-x')).toMatchObject({ identifier: 'x', supported: true, disabled: false });
    expect(list.find((c: any) => c.id === 'acc-li').identifier).toBe('linkedin');
    expect(list.find((c: any) => c.id === 'acc-yt').supported).toBe(false); // video only
    expect(list.find((c: any) => c.id === 'acc-nostr')).toMatchObject({ identifier: 'reddit', supported: false });
    expect(list.find((c: any) => c.id === 'acc-off').disabled).toBe(true);
    expect(PLATFORM_OF).toMatchObject({ x: 'TWITTER', gmb: 'GOOGLE_BUSINESS', bluesky: 'BLUESKY' });
  });

  it('saves drafts with saveAsDraft and never publishes them', async () => {
    for (const id of ['acc-x', 'acc-li', 'acc-yt', 'acc-nostr', 'acc-fb']) await t.api.put(`/api/agency/social/channels/${id}`, { location_id: t.api.location });
    const s = (await t.api.get('/api/social?refresh=1')).data;
    expect(s).toMatchObject({ provider: 'adaptlypost', configured: true });
    expect(s.postiz_url).toBeUndefined();
    expect(s.channels.map((c: any) => c.id).sort()).toEqual(['acc-fb', 'acc-li', 'acc-nostr', 'acc-x', 'acc-yt']);
    // Foreign channel, unsupported platform.
    expect((await t.api.post('/api/social/posts', { content: 'Hallo', integration_ids: ['acc-agency'], type: 'draft' })).status).toBe(400);
    expect((await t.api.post('/api/social/posts', { content: 'Hallo', integration_ids: ['acc-nostr'], type: 'draft' })).status).toBe(400);
    calls.length = 0;
    const r = await t.api.post('/api/social/posts', { content: 'Entwurf', integration_ids: ['acc-x', 'acc-li'], type: 'draft', date: new Date(Date.now() - 864e5).toISOString() });
    expect(r.status).toBe(200);
    expect(r.data.postiz_ids).toEqual(['post-1']);
    const sent = calls.find((c) => c.path === '/social-posts' && c.method === 'POST')!.body;
    expect(sent).toMatchObject({ saveAsDraft: true, contentType: 'TEXT', text: 'Entwurf', accountIds: ['acc-x', 'acc-li'] });
    expect(sent.scheduledAt).toBeUndefined();
    expect(typeof sent.timezone).toBe('string');
  });

  it('sends scheduledAt for scheduled posts and nothing immediate', async () => {
    const when = new Date(Date.now() + 3 * 864e5).toISOString();
    calls.length = 0;
    const r = await t.api.post('/api/social/posts', { content: 'Geplant', integration_ids: ['acc-x'], type: 'schedule', date: when });
    expect(r.status).toBe(200);
    const sent = calls.find((c) => c.path === '/social-posts' && c.method === 'POST')!.body;
    expect(sent.scheduledAt).toBe(when);
    expect(sent.saveAsDraft).toBeUndefined();
    expect((await t.api.post('/api/social/posts', { content: 'Alt', integration_ids: ['acc-x'], type: 'schedule', date: '2020-01-01T10:00:00Z' })).status).toBe(400);
  });

  it('uploads own images in two steps (upload URL, then PUT) and posts the public address', async () => {
    const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
    const up = (await t.api.post('/api/uploads', { name: 'bild.png', data: png })).data;
    calls.length = 0;
    uploaded.length = 0;
    const when = new Date(Date.now() + 2 * 864e5).toISOString();
    const r = await t.api.post('/api/social/posts', { content: 'Mit Bild', integration_ids: ['acc-x'], type: 'schedule', date: when, upload_ids: [up.id] });
    expect(r.status).toBe(200);
    const order = calls.map((c) => `${c.method} ${c.path}`);
    expect(order.indexOf('POST /upload-urls')).toBeGreaterThanOrEqual(0);
    expect(order.indexOf('POST /upload-urls')).toBeLessThan(order.indexOf('POST /social-posts'));
    expect(calls.find((c) => c.path === '/upload-urls')!.body.files[0].mimeType).toBe('image/png');
    expect(uploaded).toHaveLength(1);
    expect(uploaded[0]).toMatchObject({ type: 'image/png' });
    expect(uploaded[0].size).toBeGreaterThan(10);
    const sent = calls.find((c) => c.path === '/social-posts' && c.method === 'POST')!.body;
    expect(sent.contentType).toBe('IMAGE');
    expect(sent.mediaUrls[0]).toMatch(/^https:\/\/files\.example\.com\/pub\/.+\.png$/);
  });

  it('fetches a video address and enforces the size cap', async () => {
    const cfg = { api_key: KEY };
    uploaded.length = 0;
    const r = await uploadMedia(cfg, { url: 'https://media.example.com/clip.mp4' }, 'clip');
    expect(r).toMatchObject({ video: true, url: 'https://files.example.com/pub/clip.mp4' });
    expect(uploaded[0]).toMatchObject({ size: 16, type: 'video/mp4' });
    const big = Buffer.alloc(21 * 1024 * 1024);
    await expect(uploadMedia(cfg, { url: 'x', mime: 'image/png', read: async () => big }, 'big')).rejects.toThrow('20 MB');
    await expect(uploadMedia(cfg, { url: 'x', mime: 'application/zip', read: async () => Buffer.from('a') }, 'z')).rejects.toThrow('nimmt nur');
  });

  it('lists posts per channel without foreign ones, and deletes only its own', async () => {
    // A post of the agency's own channel and one that spans a foreign channel.
    posts.push({ id: 'post-agency', text: 'intern', status: 'SCHEDULED', scheduledAt: new Date(Date.now() + 864e5).toISOString(), createdAt: new Date().toISOString(), platforms: [{ id: 'ea', platform: 'TWITTER', status: 'PENDING', connectionId: 'acc-agency' }] });
    posts.push({ id: 'post-mixed', text: 'gemischt', status: 'SCHEDULED', scheduledAt: new Date(Date.now() + 864e5).toISOString(), createdAt: new Date().toISOString(), platforms: [{ id: 'em1', platform: 'TWITTER', status: 'PENDING', connectionId: 'acc-x' }, { id: 'em2', platform: 'TWITTER', status: 'PENDING', connectionId: 'acc-agency' }] });
    const list = (await t.api.get('/api/social/posts?refresh=1')).data;
    expect(list.every((p: any) => p.integration.id !== 'acc-agency')).toBe(true);
    expect(list.some((p: any) => p.id === 'post-agency:ea')).toBe(false);
    const own = list.find((p: any) => p.content === 'Entwurf');
    expect(own).toBeTruthy();
    // The real API sends no accountName for drafts and scheduled entries: the name comes from the channel list.
    expect(own.integration.name).toBeTruthy();
    const date = encodeURIComponent(new Date(Date.now() + 864e5).toISOString());
    expect((await t.api.del(`/api/social/posts/post-agency:ea?date=${date}`)).status).toBe(404);
    expect((await t.api.del(`/api/social/posts/post-mixed:em1?date=${date}`)).status).toBe(400);
    expect(posts.some((p) => p.id === 'post-mixed')).toBe(true);
    calls.length = 0;
    expect((await t.api.del(`/api/social/posts/${encodeURIComponent(own.id)}?date=${date}`)).status).toBe(200);
    expect(calls.some((c) => c.method === 'DELETE' && c.path === '/social-posts/post-1')).toBe(true);
    expect(posts.some((p) => p.id === 'post-1')).toBe(false);
  });

  it('finds a Facebook post by its page id: the entry connectionId is not the account id on the live API', async () => {
    posts.push({ id: 'post-fb', text: 'Seite', status: 'COMPLETED', scheduledAt: null, createdAt: new Date().toISOString(), platforms: [{ id: 'efb', platform: 'FACEBOOK', status: 'PUBLISHED', connectionId: 'conn-other', pageId: 'page-123', accountName: 'Seite', publishedAt: new Date().toISOString(), postUrl: 'https://www.facebook.com/page-123_1' }] });
    const list = (await t.api.get('/api/social/posts?refresh=1')).data;
    expect(list.find((p: any) => p.id === 'post-fb:efb')).toMatchObject({ state: 'PUBLISHED', integration: { id: 'acc-fb' } });
  });

  it('maps analytics and connect links', async () => {
    const stats = (await t.api.get('/api/social/analytics/acc-x?days=30')).data;
    expect(stats.find((s: any) => s.label === 'Views').data[0].total).toBe('120');
    expect((await t.api.get('/api/social/analytics/acc-agency')).status).toBe(404);
    const c = await t.api.post('/api/social/connect/x');
    expect(c.data.url).toBe('https://post.example.com/connect/t/twitter');
    expect((await t.api.post('/api/social/connect/listmonk')).status).toBe(400);
  });

  it('maps 401, 403, 429 and other failures to clear errors', async () => {
    const cfg = { api_key: KEY };
    failWith = { status: 429, headers: { 'retry-after': '30' } };
    await expect(adaptly(cfg, 'GET', '/me')).rejects.toMatchObject({ status: 429, message: expect.stringContaining('30 Sekunden') });
    failWith = { status: 429 };
    await expect(adaptly(cfg, 'GET', '/me')).rejects.toMatchObject({ status: 429, message: expect.stringContaining('ein paar Minuten') });
    failWith = { status: 403, body: { statusCode: 403, message: 'x', code: 'permission_denied', requiredPermission: 'posts.publish' } };
    await expect(adaptly(cfg, 'GET', '/me')).rejects.toMatchObject({ message: expect.stringContaining('posts.publish') });
    failWith = { status: 403, body: { statusCode: 403, message: 'x', code: 'subscription_required' } };
    await expect(adaptly(cfg, 'GET', '/me')).rejects.toMatchObject({ message: expect.stringContaining('Abo') });
    failWith = { status: 500, body: { statusCode: 500, message: 'kaputt' } };
    await expect(adaptly(cfg, 'GET', '/me')).rejects.toMatchObject({ message: 'AdaptlyPost (500): kaputt' });
    failWith = null;
    await expect(adaptly({ api_key: 'wrong' }, 'GET', '/me')).rejects.toMatchObject({ status: 502, message: expect.stringContaining('ungültig') });
  });

  it('keeps the setting away from members without the agency role', async () => {
    await t.api.post('/api/users', { email: 'nur-kontakte@x.de', password: 'geheim12345', locations: [t.api.location], permissions: ['contacts'] });
    t.api.clearCookie();
    await t.api.post('/api/auth/login', { email: 'nur-kontakte@x.de', password: 'geheim12345' });
    expect((await t.api.get('/api/agency/social')).status).toBe(403);
    expect((await t.api.patch('/api/agency/social/adaptlypost', { api_key: KEY })).status).toBe(403);
    expect((await t.api.patch('/api/agency/social', { provider: 'postiz' })).status).toBe(403);
  });
});
