/**
 * What the social planner (modules/social.ts) needs from the service that does the posting. Two exist: Postiz (self-hosted,
 * built into social.ts) and AdaptlyPost (modules/social-adaptly.ts). Channels and posts are handed over in the shape Postiz
 * uses (`identifier`, `state` QUEUE | PUBLISHED | ERROR | DRAFT …), so the planner and its web page know one vocabulary.
 */

export interface RawChannel {
  id: string;
  name: string;
  /** The planner's platform identifier (x, linkedin, facebook …), see PROVIDERS in modules/social.ts. */
  identifier: string;
  picture?: string;
  profile?: string | null;
  disabled?: boolean;
}

export interface RawPost {
  id: string;
  content: string;
  publishDate: string;
  state: string;
  releaseURL?: string | null;
  group?: string | null;
  integration: { id: string; [k: string]: any };
  /** Provider-specific data the provider needs again to delete the post. */
  [k: string]: any;
}

export interface MediaIn {
  /** Public address of the file (a signed link for a video clip, `/uploads/…` for an image). */
  url: string;
  /** A file of this server (the sub-account's own upload): can be read without a request. */
  read?: () => Promise<Buffer>;
  mime?: string;
}

export interface CreateIn {
  channels: { id: string; identifier: string }[];
  type: 'now' | 'schedule' | 'draft';
  /** ISO time: the schedule, or the planned date of a draft. */
  date: string;
  content: string;
  title: string;
  /** Follow-up parts (an X thread). */
  thread: string[];
  media: MediaIn[];
  video: boolean;
  timezone: string;
}

export interface SocialProvider {
  key: 'postiz' | 'adaptlypost';
  label: string;
  /** What the planner may offer for this provider. */
  capabilities: { connect: boolean; analytics: boolean };
  /** The platforms (keys of CONNECTABLE) a client can connect from the planner. */
  connectable: string[];
  configured(): boolean;
  channels(): Promise<RawChannel[]>;
  posts(from: string, to: string): Promise<RawPost[]>;
  /** One post by id; `at` is the date the planner knows it by. */
  find(id: string, at: Date): Promise<RawPost | undefined>;
  /** `type` is what happened: a workspace that needs approval turns a post into a draft. */
  create(input: CreateIn): Promise<{ ids: string[]; type: string }>;
  remove(post: RawPost, mine: Set<string>): Promise<void>;
  analytics(channelId: string, days: number): Promise<any[]>;
  /** The address where the client signs in to the platform. */
  connect(platform: string): Promise<string>;
}
