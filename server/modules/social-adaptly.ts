import type { App } from '../core/app.js';
import { HttpError, bad } from '../core/http.js';
import { IDENTIFIER_OF, PLATFORM_OF, THREAD_PLATFORMS, adaptly, uploadMedia, type AdaptlyConfig } from '../services/adaptlypost.js';
import type { CreateIn, RawChannel, RawPost, SocialProvider } from '../services/social-provider.js';
import { openSecret } from './mail-sync.js';

/**
 * AdaptlyPost as the posting engine of the social planner (docs/social-planner.md#adaptlypost-as-the-posting-engine).
 * The planner talks to this through the SocialProvider interface; the Postiz variant stays in social.ts.
 */

/** What the planner needs from the key: `GET /me` lists the permissions the key holds. */
export const NEEDED_PERMISSIONS = ['accounts.read', 'posts.read', 'posts.draft', 'posts.schedule', 'posts.publish', 'media.upload'];

/** The key and workspace: agency settings (key sealed), else PGHL_ADAPTLYPOST_KEY / PGHL_ADAPTLYPOST_WORKSPACE. */
export function adaptlyConfig(app: App): AdaptlyConfig | null {
  const row = app.db.get('SELECT value FROM agency_settings WHERE key = ?', 'adaptlypost');
  const v = row ? JSON.parse(row.value) : {};
  let api_key = '';
  try {
    api_key = v.api_key_sealed ? openSecret(app, v.api_key_sealed) : '';
  } catch {
    api_key = '';
  }
  api_key = api_key || process.env.PGHL_ADAPTLYPOST_KEY || '';
  const workspace_id = v.workspace_id || process.env.PGHL_ADAPTLYPOST_WORKSPACE || '';
  return api_key ? { api_key, ...(workspace_id ? { workspace_id } : {}) } : null;
}

/** Post status of AdaptlyPost → the planner's states. */
function stateOf(post: any, entry: any): string {
  if (entry?.status === 'PUBLISHED') return 'PUBLISHED';
  if (entry?.status === 'FAILED') return 'ERROR';
  if (post.status === 'DRAFT') return 'DRAFT';
  if (post.status === 'FAILED') return 'ERROR';
  return 'QUEUE';
}

export function adaptlyProvider(app: App, connectable: string[]): SocialProvider {
  const cfgOrFail = () => {
    const c = adaptlyConfig(app);
    if (!c) throw new HttpError(409, 'Social Planner ist noch nicht verbunden (Agentur → Integrationen)');
    return c;
  };
  /** Facebook entries may carry the page id instead of the account id (`pageId` of /social-accounts). */
  const pageToAccount = new Map<string, string>();
  /** Account id → display name: AdaptlyPost leaves `accountName` out of entries that are not published yet (drafts, scheduled). */
  const nameOf = new Map<string, string>();

  function entryAccount(e: any): string {
    // A Facebook entry carries the page id in `pageId` and a connectionId that is NOT the account id of /social-accounts
    // (seen on the live API); the page id is the stable link to the account.
    return (e.pageId && pageToAccount.get(String(e.pageId))) || pageToAccount.get(String(e.connectionId)) || String(e.connectionId ?? e.pageId ?? '');
  }
  function rowsOf(p: any): RawPost[] {
    const entries: any[] = Array.isArray(p?.platforms) ? p.platforms : [];
    return entries.map((e) => ({
      id: `${p.id}:${e.id}`,
      postId: p.id,
      entries,
      content: e.text ?? p.text ?? '',
      publishDate: e.publishedAt ?? p.scheduledAt ?? p.createdAt,
      state: stateOf(p, e),
      releaseURL: e.postUrl ?? null,
      group: p.id,
      integration: { id: entryAccount(e), providerIdentifier: IDENTIFIER_OF[e.platform] ?? String(e.platform ?? '').toLowerCase(), name: e.accountName || nameOf.get(entryAccount(e)) || '', picture: '' },
    }));
  }

  return {
    key: 'adaptlypost',
    label: 'AdaptlyPost',
    capabilities: { connect: true, analytics: true },
    connectable: connectable.filter((c) => PLATFORM_OF[c]),
    configured: () => !!adaptlyConfig(app),

    async channels(): Promise<RawChannel[]> {
      const r = await adaptly<{ accounts: any[] }>(cfgOrFail(), 'GET', '/social-accounts');
      pageToAccount.clear();
      nameOf.clear();
      return (r?.accounts ?? []).map((a) => {
        nameOf.set(String(a.id), a.displayName || a.username || String(a.platform));
        if (a.pageId && a.pageId !== a.id) pageToAccount.set(String(a.pageId), String(a.id));
        return {
          id: String(a.id),
          name: a.displayName || a.username || String(a.platform),
          identifier: IDENTIFIER_OF[a.platform] ?? String(a.platform).toLowerCase(),
          picture: a.avatarUrl || '',
          profile: a.username || null,
          disabled: a.status !== 'active',
        };
      });
    },

    /** One row per platform entry of a post (like Postiz, which has one post per channel). Row id: `<post>:<entry>`. */
    async posts(from, to): Promise<RawPost[]> {
      const cfg = cfgOrFail();
      const out: RawPost[] = [];
      if (!nameOf.size) await this.channels();
      for (let offset = 0, page = 0; page < 10; page++, offset += 100) {
        const r = await adaptly<any>(cfg, 'GET', `/social-posts?startDate=${encodeURIComponent(from)}&endDate=${encodeURIComponent(to)}&limit=100&offset=${offset}&sortOrder=OLDEST`);
        for (const p of r?.posts ?? []) out.push(...rowsOf(p));
        if (!r?.hasMore) break;
      }
      return out;
    },

    async find(id, _at): Promise<RawPost | undefined> {
      const postId = id.split(':')[0];
      let p: any;
      try {
        p = await adaptly<any>(cfgOrFail(), 'GET', `/social-posts/${encodeURIComponent(postId)}`);
      } catch (e) {
        if (/\(404\)/.test((e as Error).message)) return undefined;
        throw e;
      }
      return rowsOf(p).find((r) => r.id === id) ?? rowsOf(p)[0];
    },

    async create(input: CreateIn) {
      const cfg = cfgOrFail();
      const platformOf = (c: { identifier: string }) => PLATFORM_OF[c.identifier];
      for (const c of input.channels) if (!platformOf(c)) throw bad(`${c.identifier}: bitte direkt in AdaptlyPost posten`);
      // Media first: the files go to AdaptlyPost's storage, the post carries the returned public addresses.
      const mediaUrls: string[] = [];
      let kind: 'TEXT' | 'IMAGE' | 'VIDEO' | 'CAROUSEL' = 'TEXT';
      if (input.media.length) {
        const own = `${app.baseUrl()}/`;
        for (const [i, m] of input.media.entries()) {
          if (!m.read && !m.url.startsWith(own)) throw bad('Medien müssen von diesem Server stammen');
          const up = await uploadMedia(cfg, m, `media-${i + 1}`);
          if (up.video !== input.video) throw bad(input.video ? 'Hier ist nur ein Video möglich' : 'Videos gehen hier nur als Video-Post');
          mediaUrls.push(up.url);
        }
        if (input.video && mediaUrls.length > 1) throw bad('Ein Video-Post enthält genau ein Video');
        kind = input.video ? 'VIDEO' : mediaUrls.length === 1 ? 'IMAGE' : 'CAROUSEL';
      }
      const has = (p: string) => input.channels.filter((c) => platformOf(c) === p);
      const threadFor = input.thread.length ? input.channels.map(platformOf).filter((p, i, a) => THREAD_PLATFORMS.includes(p) && a.indexOf(p) === i) : [];
      const scheduled = input.type === 'schedule' || (input.type === 'draft' && new Date(input.date).getTime() > Date.now() + 60_000);
      const body: Record<string, unknown> = {
        contentType: kind,
        timezone: input.timezone || 'UTC',
        accountIds: input.channels.map((c) => c.id),
        text: input.content,
        ...(mediaUrls.length ? { mediaUrls } : {}),
        ...(scheduled ? { scheduledAt: input.date } : {}),
        // Without scheduledAt and saveAsDraft the post goes out at once: only for type 'now'.
        ...(input.type === 'draft' ? { saveAsDraft: true } : {}),
        ...(threadFor.length ? { threadReplies: threadFor.map((platform) => ({ platform, texts: input.thread })) } : {}),
        ...(has('YOUTUBE').length ? { youtubeConfigs: has('YOUTUBE').map((c) => ({ connectionId: c.id, postType: 'SHORTS', videoTitle: input.title.slice(0, 100), privacyStatus: 'public', madeForKids: false })) } : {}),
        ...(has('TIKTOK').length ? { tiktokConfigs: has('TIKTOK').map((c) => ({ connectionId: c.id, privacyLevel: 'PUBLIC_TO_EVERYONE', allowComments: true, allowDuet: false, allowStitch: false })) } : {}),
        ...(has('INSTAGRAM').length ? { instagramConfigs: has('INSTAGRAM').map((c) => ({ connectionId: c.id, postType: input.video ? 'REEL' : 'FEED' })) } : {}),
      };
      const res = await adaptly<any>(cfg, 'POST', '/social-posts', body);
      if (!res?.postId) throw new HttpError(502, 'AdaptlyPost hat keine Post-ID geliefert');
      // A workspace that requires approval keeps the post as a draft until an admin or editor approves it.
      return { ids: [String(res.postId)], type: res.awaitingApproval ? 'draft' : input.type };
    },

    async remove(post, mine) {
      // A post can span several channels (made in the AdaptlyPost dashboard): only remove what is entirely this client's.
      const entries: any[] = post.entries ?? [];
      if (entries.some((e) => !mine.has(entryAccount(e)))) throw bad('Der Post gehört auch zu anderen Kanälen – bitte direkt in AdaptlyPost löschen');
      if (entries.some((e) => e.status === 'PUBLISHED')) throw bad('Schon veröffentlicht – bitte direkt auf der Plattform löschen');
      await adaptly(cfgOrFail(), 'DELETE', `/social-posts/${encodeURIComponent(String(post.postId))}`);
    },

    async analytics(channelId, days) {
      const to = new Date();
      const from = new Date(to.getTime() - days * 864e5);
      const r = await adaptly<any>(cfgOrFail(), 'GET', `/analytics/overview?from=${encodeURIComponent(from.toISOString())}&to=${encodeURIComponent(to.toISOString())}&connectionIds=${encodeURIComponent(channelId)}`);
      const labels: Record<string, string> = { views: 'Views', likes: 'Likes', comments: 'Comments', shares: 'Shares', saves: 'Saves', reach: 'Reach', engagements: 'Engagements', followers: 'Followers', postsCount: 'Posts' };
      const out: any[] = [];
      for (const [k, label] of Object.entries(labels)) {
        const m = r?.[k];
        if (!m || typeof m.value !== 'number') continue;
        out.push({ label, data: [{ total: String(m.value), date: to.toISOString() }], ...(typeof m.deltaPercent === 'number' ? { percentageChange: m.deltaPercent } : {}) });
      }
      return out;
    },

    async connect(platform) {
      const p = PLATFORM_OF[platform];
      if (!p) throw bad('Diese Plattform lässt sich hier nicht verbinden');
      // A private link that offers only this platform and expires after an hour; needs the key's accounts.manage permission.
      const r = await adaptly<any>(cfgOrFail(), 'POST', '/connect-links', { name: 'HyperLevel', visibility: 'PRIVATE', allowedPlatforms: [p], expiresAt: new Date(Date.now() + 3_600_000).toISOString() });
      const url = (r?.startUrls ?? []).find((s: any) => s.platform === p)?.url || r?.url;
      if (!url) throw new HttpError(502, 'AdaptlyPost hat keinen Login-Link geliefert');
      return String(url);
    },
  };

}
