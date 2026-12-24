import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import { describe, expect, it } from 'vitest';
import { logical, logicalCss, parts } from '../scripts/css-logical';

/** left/right in the style sheets become start/end in the build, so Arabic gets a mirrored page (scripts/css-logical.ts). */
const run = (css: string) => postcss([logicalCss() as any]).process(css, { from: undefined }).css;

describe('logical CSS', () => {
  it('splits values at spaces outside of parentheses', () => {
    expect(parts('0 calc(2px + 3px) var(--x, 1px 2px) 4px')).toEqual(['0', 'calc(2px + 3px)', 'var(--x, 1px 2px)', '4px']);
  });

  it('turns sides into start and end, one declaration into the same place', () => {
    expect(run('.a { margin-left: 4px; border-right: 1px solid red !important; left: 0; text-align: right; color: red }')).toBe(
      '.a { margin-inline-start: 4px; border-inline-end: 1px solid red !important; inset-inline-start: 0; text-align: end; color: red }',
    );
    expect(run('.a { border-left-color: red; border-top-left-radius: 9px }')).toBe('.a { border-inline-start-color: red; border-start-start-radius: 9px }');
  });

  it('splits shorthands only when left and right differ', () => {
    expect(logical('padding', '1px 2px 3px 4px')).toEqual([['padding-block', '1px 3px'], ['padding-inline', '4px 2px']]);
    expect(logical('margin', '1px 2px 3px 2px')).toBeUndefined();
    expect(logical('margin', '1px 2px')).toBeUndefined();
    expect(logical('inset', '0 30% 0 0')).toEqual([['inset-block', '0'], ['inset-inline', '0 30%']]);
    expect(logical('border-radius', '0 8px 8px 0')).toEqual([
      ['border-start-start-radius', '0'],
      ['border-start-end-radius', '8px'],
      ['border-end-end-radius', '8px'],
      ['border-end-start-radius', '0'],
    ]);
    expect(logical('border-radius', '8px 8px 0 0')).toBeUndefined();
    expect(logical('border-radius', '8px')).toBeUndefined();
  });

  it('turns sideways moves around under dir="rtl"', () => {
    expect(logical('transform', 'translateX(-50%)')).toEqual([['transform', 'translateX(calc(-50% * var(--dir, 1)))']]);
    expect(logical('transform', 'translate(-50%, 12px) scale(.9)')).toEqual([['transform', 'translate(calc(-50% * var(--dir, 1)), 12px) scale(.9)']]);
    expect(logical('transform', 'translate(0, 12px)')).toBeUndefined();
    expect(logical('transform', 'translateY(4px) rotate(3deg)')).toBeUndefined();
  });

  it('mirrors the sideways offset of shadows', () => {
    expect(logical('box-shadow', 'inset 3px 0 0 var(--brand)')).toEqual([['box-shadow', 'inset calc(3px * var(--dir, 1)) 0 0 var(--brand)']]);
    expect(logical('box-shadow', '0 1px 2px rgba(0, 0, 0, .1), 12px 0 40px rgba(0, 0, 0, .35)')).toEqual([['box-shadow', '0 1px 2px rgba(0, 0, 0, .1), calc(12px * var(--dir, 1)) 0 40px rgba(0, 0, 0, .35)']]);
    expect(logical('box-shadow', 'var(--shadow)')).toBeUndefined();
    expect(logical('box-shadow', 'none')).toBeUndefined();
  });

  it('a text that is cut off keeps its beginning on a right-to-left page', () => {
    const out = run('.a, .b { overflow: hidden; text-overflow: ellipsis } .c { text-overflow: clip }');
    expect(out).toContain("[dir='rtl'] .a, [dir='rtl'] .b { unicode-bidi: plaintext; text-align: -webkit-match-parent }");
    expect(out).not.toContain("[dir='rtl'] .c");
  });

  it('leaves a locked rule alone and drops the marker', () => {
    expect(run('.tip { direction-lock: ltr; left: 0; transform: translateX(-50%) } .b { left: 0 }')).toBe('.tip { left: 0; transform: translateX(-50%) } .b { inset-inline-start: 0 }');
  });

  it('no style sheet of the app writes start/end by hand next to left/right (the build does it)', () => {
    const root = fileURLToPath(new URL('../web/src', import.meta.url));
    const files = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.css'));
    expect(files.length).toBeGreaterThan(50);
    for (const f of files) {
      const out = run(readFileSync(join(root, f), 'utf8'));
      expect(out, f).not.toMatch(/(?:^|[;{\s])(?:margin|padding)-(?:left|right)\s*:/m);
      expect(out, f).not.toContain('direction-lock');
    }
  });
});
