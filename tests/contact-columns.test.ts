import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(new URL(`../web/src/${p}`, import.meta.url), 'utf8');

/** A wrapping flex row starts its next line below the tallest box: long notes pushed the side boxes out of sight. */
describe('contact page columns', () => {
  it('card, timeline and side boxes are the three children of the column grid, in reading order', () => {
    const page = read('pages/Contacts.tsx');
    const at = ['className="contact-cols-box"', 'className="contact-cols"', 'data-tour="contact-card"', 'className="contact-main"', 'className="contact-side"'].map((s) => page.indexOf(s));
    expect(at).not.toContain(-1);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  it('with two columns the timeline spans both rows, so its height never moves the side boxes', () => {
    const css = read('styles.css');
    expect(css).toMatch(/\.contact-cols-box \{ container-type: inline-size; \}/);
    const two = css.slice(css.indexOf('@container (min-width: 560px)'), css.indexOf('@container (min-width: 1004px)'));
    expect(two).toContain('grid-template-rows: auto 1fr');
    expect(two).toContain('.contact-main { grid-column: 2; grid-row: 1 / span 2; }');
  });
});
