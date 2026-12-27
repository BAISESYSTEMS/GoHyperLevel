import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { DRAWER_MEDIA, loadTreeHidden, saveTreeHidden } from '../web/src/pages/wiki-side';

afterEach(() => vi.unstubAllGlobals());

describe('hidden page tree of the wiki', () => {
  it('is shown at first and remembers the choice', () => {
    const m = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => m.set(k, v), removeItem: (k: string) => m.delete(k) });
    expect(loadTreeHidden()).toBe(false);
    saveTreeHidden(true);
    expect(loadTreeHidden()).toBe(true);
    saveTreeHidden(false);
    expect(loadTreeHidden()).toBe(false);
    expect(m.size).toBe(0);
  });

  it('works without storage (private mode)', () => {
    const no = () => {
      throw new Error('blocked');
    };
    vi.stubGlobal('localStorage', { getItem: no, setItem: no, removeItem: no });
    expect(loadTreeHidden()).toBe(false);
    expect(() => saveTreeHidden(true)).not.toThrow();
  });

  it('switches to the drawer at the width the stylesheet uses', () => {
    const css = readFileSync(new URL('../web/src/pages/collab.css', import.meta.url), 'utf8');
    expect(css.split('/* phone: the tree becomes a drawer */')[1]).toContain(`@media ${DRAWER_MEDIA}`);
  });
});
