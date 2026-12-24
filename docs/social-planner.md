**English** · [Deutsch](social-planner.de.md)

# Social Planner: client approval and evergreen categories

The Social Planner schedules posts for the channels of a sub-account through a self-hosted Postiz instance or [AdaptlyPost](#adaptlypost-as-the-posting-engine) (set it up under *Agency → Integrations*, see [self-hosting.md](self-hosting.md) and [api.md](api.md)). This page describes two extensions: **client approval by link** and **evergreen categories**.

## Client approval (magic link)

*Social Planner → Approvals → Send for approval*: pick the channels, write one or more posts (up to 30) with a scheduled time, and add a title for the client under *More fields* – *Create link* gives you **one link for all posts**. The client needs no login: they see each post with its text, images and date, and click **Approve**, **Request changes** (with a note) or **Reject**.

- **Approved** → the post is scheduled through the Social Planner right away (if the date is already in the past, it goes to Postiz as a draft). If that fails (planner not connected, channel removed), the post stays *Approved* with the reason, and *Schedule* retries it.
- **Changes requested** → the note appears in the list; the client can still approve the same post later.
- Links are valid for **30 days**; only a hash of the link is stored. Every decision fires the `social.approval` event (for workflows and webhooks).
- API: `GET|POST /api/social-approvals` (`{title?, posts: [{content, integration_ids, date?, upload_ids?}]}` → `{url, expires_at, approvals}`), `POST /api/social-approvals/:id/schedule`, `DELETE /api/social-approvals/:id`; client page `GET /social-review/:token`. MCP: `ghl_social_approval_list`, `ghl_social_approval_create` (returns the URL, sends nothing).

## Evergreen categories

*Social Planner → Evergreen*: a category (e.g. “Tips”, “Customer quotes”) collects **reusable posts** and has a **weekly plan** (e.g. Tue 09:00, Thu 17:00, in the sub-account's time zone) and channels. With *Post automatically*, each slot publishes the post that has been used **least often** (the oldest one on a tie). *Post the next one now* publishes right away.

- *More fields*: **Reuse** (on by default) – once every post has gone out, it starts over; off: the category **pauses** when nothing unused is left. This is also where the next slots are listed with their posts, and *Delete category*.
- Every run is logged (last 50); an error (e.g. planner not connected) is shown on the category, and the next slot still runs.
- API: `GET|POST /api/social-queues`, `PATCH|DELETE /api/social-queues/:id` (`{name, integration_ids, slots: [{day: mon…sun, time: "HH:MM"}], recycle, active}`), `POST /api/social-queues/:id/items` (`{content}` or `{items: [...]}`), `PATCH|DELETE /api/social-queues/:id/items/:item`, `GET /api/social-queues/:id/preview`, `POST /api/social-queues/:id/run`. MCP: `ghl_social_queues`, `ghl_social_queue_add`.

## AdaptlyPost as the posting engine

Instead of a self-hosted Postiz you can post through [AdaptlyPost](https://adaptlypost.com), a hosted service. Postiz stays the default; nothing changes until you switch.

**Set up**

1. In AdaptlyPost, create an API key and connect the social accounts there (HyperLevel only lists them).
2. In HyperLevel, **Agency → Integrations → Setup**: pick *AdaptlyPost*, enter the key and, if your key spans several workspaces, the workspace ID, then *Save & test*. The key is checked with `GET /me`, stored sealed and never sent back to the browser (the page only shows that a key is set). Environment alternative: `PGHL_SOCIAL_PROVIDER=adaptlypost`, `PGHL_ADAPTLYPOST_KEY`, `PGHL_ADAPTLYPOST_WORKSPACE` (see [self-hosting.md](self-hosting.md)).
3. Assign every channel to a sub-account, exactly as with Postiz.

API: `PATCH /api/agency/social` (`{provider}` switches the engine) and `PATCH /api/agency/social/adaptlypost` (`{api_key?, workspace_id?}`), both agency admins only.

**Permissions the key needs:** `accounts.read` (channels), `posts.read` (calendar), `posts.draft`, `posts.schedule`, `posts.publish` (drafts, scheduled and immediate posts; deleting needs `posts.draft`) and `media.upload` (images and videos). Optional: `accounts.manage` (the *Connect channel* button creates a connect link) and `analytics.read` (channel statistics). The setup card lists the permissions your key lacks.

**Behaviour and limits**

- Drafts are saved with `saveAsDraft`, scheduled posts send `scheduledAt` in the sub-account's time zone, and a post only goes out immediately where the planner already offers *Post now*. If the AdaptlyPost workspace requires approval, the post becomes a draft there and HyperLevel shows it as a draft.
- Supported channels: X, LinkedIn, Facebook, Instagram, Threads, Bluesky, Mastodon, Telegram, Google Business, YouTube, TikTok and Pinterest. Other platforms (for example Nostr, VK, Listmonk) are shown as unsupported.
- Media is fetched from this server, checked (images up to 20 MB, videos up to 512 MB, JPG/PNG/GIF/WebP/MP4/MOV) and uploaded through AdaptlyPost's upload URLs; then the public address goes into the post. Media from other hosts is refused.
- Threads work on X, Threads, Bluesky and Mastodon. YouTube and TikTok are for video posts only. Some platforms allow one account per post.
- The calendar shows one entry per channel. Deleting removes the whole AdaptlyPost post, so it is refused if it also belongs to channels of another sub-account or is already published.
- Errors are explicit: invalid key, missing permission, inactive subscription, and rate limits (with the wait time) are reported as such.
- Not verified against the live service: connect links, analytics and whether drafts appear in date-range lists. If a call is refused, the rest of the planner keeps working and you can use AdaptlyPost directly.

## For developers

The provider interface is in `server/services/social-provider.ts` (Postiz inside `modules/social.ts`, AdaptlyPost in `modules/social-adaptly.ts` with its client `services/adaptlypost.ts`; tests use `setAdaptlyFetch`, see `tests/adaptlypost.test.ts`). `server/modules/social-approval.ts` (tables `social_approval_links`, `social_approvals`) and `server/modules/social-queues.ts` (tables `social_queues`, `social_queue_items`, `social_queue_runs`; schedule purely in `cleanSlots`/`nextSlot`, scheduler via `app.onTick`, hook `app.services.socialQueues.run`) both post through `app.services.socialPost` from `modules/social.ts` – one registry line `...gapsSitesModules`. Interface: `web/src/pages/SocialExtras.tsx` (its own chunk). Tests: `tests/gaps-sites-marketing.test.ts` (with a fake Postiz).
