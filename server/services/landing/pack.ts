import type { AgenticCopy } from '../landing-agentic-copy.js';
import type { Copy } from '../landing-copy.js';
import type { CrowdCopy } from '../landing-crowd.js';
import type { CompareCopy } from '../landing-plan-compare.js';
import type { WaitlistCopy } from '../landing-waitlist-copy.js';

/**
 * Everything the landing page says in one language. Only types are imported here, so the language files depend on nothing.
 * tests/landing.test.ts compares each file with the English original: same number of entries, same prices and numbers.
 */
export interface LandingPack {
  copy: Copy;
  agentic: AgenticCopy;
  /** The texts of the cloud waitlist mode (replacements are keyed by this file's own texts). */
  waitlist: WaitlistCopy;
  /** The frame of the waitlist section; the form itself (with the consent) stays in the languages of cloud-waitlist.ts. */
  wait: { h2: string; lead: string; selfLead: string; selfCta: string; soon: string; planned: string; join: string };
  crowd: CrowdCopy;
  plans: CompareCopy;
  /** "Why switch", by vendor id. */
  whySwitch: Record<string, string>;
  /** Waitlist mode: [original, replacement] in the paragraphs above, by vendor id. */
  whyWaitlist: Record<string, [string, string][]>;
  /** Row names of the research files (competitors.json, replaces.json), by id. Their notes stay in the original. */
  labels: { categories: Record<string, string>; features: Record<string, string>; stack: Record<string, string> };
}
