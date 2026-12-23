import { describe, expect, it } from 'vitest';
import { sync } from '../scripts/i18n-fill';

/** npm run i18n:fill: new texts reach the other languages in English, texts nobody uses any more leave them. */
const src = [
  "import type { Catalog } from '../registry';",
  '',
  'export default {',
  "  'Kontakte': 'Contatti',",
  "  Alt: 'Vecchio',",
  "  '{n} Kontakte': { one: '{n} contatto', other: '{n} contatti' },",
  "  'Zeile\\nzwei „a“ it\\'s \"q\"': 'x',",
  '} satisfies Catalog;',
  '',
].join('\n');
const en = { Kontakte: 'Contacts', '{n} Kontakte': { one: '{n} contact', other: '{n} contacts' }, 'Zeile\nzwei „a“ it\'s "q"': 'y', 'Neu hier': "What's new", Neu: 'New', '{n} Tage': { one: '{n} day', other: '{n} days' } };

describe('i18n:fill', () => {
  it('adds what is missing in English, marks it and removes what is gone', () => {
    const r = sync(src, /^export default \{/, en);
    expect([r.added, r.removed]).toEqual([3, 1]);
    expect(r.src).not.toContain('Vecchio');
    expect(r.src).toContain("  'Kontakte': 'Contatti',\n");
    expect(r.src).toContain("  'Neu hier': 'What\\'s new', // en\n  Neu: 'New', // en\n  '{n} Tage': { one: '{n} day', other: '{n} days' }, // en\n} satisfies Catalog;");
  });

  it('changes nothing the second time', () => {
    const once = sync(src, /^export default \{/, en).src;
    expect(sync(once, /^export default \{/, en)).toEqual({ src: once, added: 0, removed: 0 });
  });
});
