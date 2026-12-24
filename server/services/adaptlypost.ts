import { HttpError } from '../core/http.js';

/**
 * Minimal client for the AdaptlyPost public API (https://adaptlypost.com/docs, OpenAPI at
 * https://post.adaptlypost.com/post/api/v1/openapi.json). A bearer key, optionally one workspace (`X-Workspace-Id`).
 */

export interface AdaptlyConfig {
  api_key: string;
  /** Only needed when the key reaches several workspaces (OAuth tokens); an API key is bound to one. */
  workspace_id?: string;
}

export const ADAPTLY_BASE = 'https://post.adaptlypost.com/post/api/v1';

let fetchImpl: typeof fetch = (input, init) => fetch(input, init);
/** Tests swap in a fake AdaptlyPost. */
export function setAdaptlyFetch(f: typeof fetch) {
  fetchImpl = f;
}
/** The same transport for the media upload (presigned URLs) and for fetching the files to upload. */
export const adaptlyTransport = (input: string, init?: RequestInit) => fetchImpl(input, init);

/**
 * The identifiers of the social planner (those of Postiz, see PROVIDERS in modules/social.ts) and the platform enum of
 * AdaptlyPost. A platform without an entry in `IDENTIFIER_OF` (Tumblr, WordPress, Reddit, Snapchat, Discord, manual
 * channels) is listed but marked unsupported rather than guessed; Nostr and VK have no AdaptlyPost counterpart.
 */
export const PLATFORM_OF: Record<string, string> = {
  x: 'TWITTER',
  linkedin: 'LINKEDIN',
  facebook: 'FACEBOOK',
  instagram: 'INSTAGRAM',
  threads: 'THREADS',
  bluesky: 'BLUESKY',
  mastodon: 'MASTODON',
  telegram: 'TELEGRAM',
  gmb: 'GOOGLE_BUSINESS',
  youtube: 'YOUTUBE',
  tiktok: 'TIKTOK',
  pinterest: 'PINTEREST',
};
export const IDENTIFIER_OF: Record<string, string> = Object.fromEntries(Object.entries(PLATFORM_OF).map(([id, p]) => [p, id]));
/** Platforms that take a thread (`threadReplies`); the others get the first part only. */
export const THREAD_PLATFORMS = ['TWITTER', 'THREADS', 'BLUESKY', 'MASTODON'];

export async function adaptly<T = any>(cfg: AdaptlyConfig, method: string, path: string, body?: unknown): Promise<T> {
  let r: Response;
  try {
    r = await fetchImpl(`${ADAPTLY_BASE}${path}`, {
      method,
      headers: {
        authorization: `Bearer ${cfg.api_key}`,
        ...(cfg.workspace_id ? { 'x-workspace-id': cfg.workspace_id } : {}),
        ...(body !== undefined ? { 'content-type': 'application/json' } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(25_000),
    });
  } catch (e) {
    throw new HttpError(502, `AdaptlyPost nicht erreichbar: ${(e as Error).message}`);
  }
  const raw = await r.text();
  let data: any = raw;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    /* plain text */
  }
  if (!r.ok) throw adaptlyError(r, data, raw);
  return data as T;
}

/** The error body is `{ statusCode, message, error, code? }`; `permission_denied` names the missing `requiredPermission`. */
function adaptlyError(r: Response, data: any, raw: string): HttpError {
  const obj = typeof data === 'object' && data ? data : {};
  if (r.status === 401) return new HttpError(502, 'AdaptlyPost: API-Schlüssel ungültig');
  if (r.status === 403) {
    if (obj.code === 'permission_denied') return new HttpError(502, `AdaptlyPost: Dem Schlüssel fehlt die Berechtigung ${String(obj.requiredPermission ?? '').slice(0, 40) || '?'}`);
    if (obj.code === 'subscription_required') return new HttpError(502, 'AdaptlyPost: Das Abo ist nicht aktiv');
    return new HttpError(502, 'AdaptlyPost: API-Schlüssel ungültig');
  }
  if (r.status === 429) {
    const wait = Math.ceil(Number(r.headers.get('retry-after')));
    return wait > 0 && wait < 86_400 ? new HttpError(429, `AdaptlyPost: zu viele Anfragen – bitte in ${wait} Sekunden nochmal`) : new HttpError(429, 'AdaptlyPost: zu viele Anfragen – bitte in ein paar Minuten nochmal');
  }
  const issues = Array.isArray(obj.issues) ? obj.issues.map((i: any) => i?.message ?? i?.error ?? '').filter(Boolean).join(', ') : '';
  const msg = issues || (Array.isArray(obj.message) ? obj.message.join(', ') : obj.message || obj.error) || (typeof data === 'string' ? raw.slice(0, 200) : '');
  return new HttpError(502, `AdaptlyPost (${r.status}): ${String(msg || 'Fehler').slice(0, 300)}`);
}

export const UPLOAD_TYPES: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', mp4: 'video/mp4', mov: 'video/quicktime' };
const MAX_BYTES = { image: 20 * 1024 * 1024, video: 512 * 1024 * 1024 };

export interface MediaSource {
  /** Public address of the file. */
  url: string;
  /** A file on this server (the sub-account's own upload): read from disk instead of fetched. */
  read?: () => Promise<Buffer>;
  mime?: string;
}

/**
 * Two steps: `POST /upload-urls` hands out a presigned address, the bytes go there with a PUT, and the returned
 * `publicUrl` is what a post carries in `mediaUrls`. Arbitrary external image addresses are not accepted by the API.
 */
export async function uploadMedia(cfg: AdaptlyConfig, src: MediaSource, name: string): Promise<{ url: string; video: boolean }> {
  let body: Buffer | ReadableStream<Uint8Array>;
  let size: number;
  let mime = src.mime ?? '';
  if (src.read) {
    body = await src.read();
    size = body.length;
  } else {
    let r: Response;
    try {
      r = await fetchImpl(src.url, { signal: AbortSignal.timeout(120_000) });
    } catch (e) {
      throw new HttpError(502, `Mediendatei nicht abrufbar: ${(e as Error).message}`);
    }
    if (!r.ok || !r.body) throw new HttpError(502, `Mediendatei nicht abrufbar: HTTP ${r.status}`);
    mime = (r.headers.get('content-type') ?? mime).split(';')[0].trim().toLowerCase();
    size = Number(r.headers.get('content-length'));
    if (!Number.isFinite(size) || size <= 0) {
      // Without a length the presigned PUT cannot be streamed: buffer, within the cap.
      const buf = Buffer.from(await r.arrayBuffer());
      body = buf;
      size = buf.length;
    } else body = r.body;
  }
  if (!Object.values(UPLOAD_TYPES).includes(mime)) throw new HttpError(400, 'AdaptlyPost nimmt nur PNG, JPG, GIF, WebP, MP4 oder MOV an');
  const video = mime.startsWith('video/');
  if (size > MAX_BYTES[video ? 'video' : 'image']) throw new HttpError(400, video ? 'Das Video ist größer als 512 MB' : 'Das Bild ist größer als 20 MB');
  const res = await adaptly<{ urls: { uploadUrl: string; publicUrl: string }[] }>(cfg, 'POST', '/upload-urls', { files: [{ fileName: `${name}.${Object.keys(UPLOAD_TYPES).find((k) => UPLOAD_TYPES[k] === mime && k !== 'jpeg')}`, mimeType: mime }] });
  const slot = res?.urls?.[0];
  if (!slot?.uploadUrl || !slot.publicUrl) throw new HttpError(502, 'AdaptlyPost hat keine Upload-Adresse geliefert');
  let put: Response;
  try {
    put = await fetchImpl(slot.uploadUrl, { method: 'PUT', headers: { 'content-type': mime, 'content-length': String(size) }, body: body as any, duplex: 'half', signal: AbortSignal.timeout(10 * 60_000) } as RequestInit);
  } catch (e) {
    throw new HttpError(502, `AdaptlyPost nicht erreichbar: ${(e as Error).message}`);
  }
  if (!put.ok) throw new HttpError(502, `AdaptlyPost (${put.status}): Upload fehlgeschlagen`);
  return { url: slot.publicUrl, video };
}
