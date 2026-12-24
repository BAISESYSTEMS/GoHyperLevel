/**
 * Reading direction for code that computes positions or directions itself (docs/translating.md). Style sheets do not need
 * this: the build turns left/right into start/end (scripts/css-logical.ts).
 */

/** −1 on a right-to-left page (Arabic), otherwise 1: multiply sideways distances and steps with it. */
export const pageDir = () => (document.documentElement.dir === 'rtl' ? -1 : 1);

/** ← and → as "back" and "forward" on this page. */
export const isBack = (key: string) => key === (pageDir() < 0 ? 'ArrowRight' : 'ArrowLeft');
export const isForward = (key: string) => key === (pageDir() < 0 ? 'ArrowLeft' : 'ArrowRight');

/** Distance of an element from the edge the reading starts at, in pixels. `fromStart(r)` is `r.left` on a left-to-right page. */
export const fromStart = (r: { left: number; right: number }) => (pageDir() < 0 ? window.innerWidth - r.right : r.left);
export const toEndOf = (r: { left: number; right: number }) => (pageDir() < 0 ? window.innerWidth - r.left : r.right);

/** Style of a fixed element that sits `x` pixels from the start edge. */
export const atStart = (x: number) => (pageDir() < 0 ? { right: x } : { left: x });

/** A phone number in its own order: between Arabic words "+49 30 123" would otherwise read "123 30 49+". */
export const ltr = <T extends string | null | undefined>(v: T) => (v && pageDir() < 0 ? `\u2066${v}\u2069` : v);
