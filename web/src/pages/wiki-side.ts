/** The page tree next to a wiki page can be hidden; this browser remembers it. On phones the tree is a drawer and ignores this. */
const key = 'pghl.wiki.side';

/** Up to this width the tree is a drawer (the same breakpoint as in collab.css). */
export const DRAWER_MEDIA = '(max-width: 860px)';

export function loadTreeHidden(): boolean {
  try {
    return localStorage.getItem(key) === 'hidden';
  } catch {
    return false;
  }
}

export function saveTreeHidden(hidden: boolean) {
  try {
    if (hidden) localStorage.setItem(key, 'hidden');
    else localStorage.removeItem(key);
  } catch {
    /* private mode */
  }
}
