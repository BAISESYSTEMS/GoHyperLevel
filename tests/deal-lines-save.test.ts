import { describe, expect, it, vi } from 'vitest';

// web/src/api.ts reads the current location when it loads
vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => undefined, removeItem: () => undefined });
const { emptyLine, toDraft, unsavedLines } = await import('../web/src/pages/SalesKit');

const saved = [{ id: 'l1', product_id: null, name: 'Beratung', description: '', qty: 2, price_cents: 25000, discount_type: 'none', discount_value: 0, tax_rate: 19 }];

describe('line items the deal save button still has to store', () => {
  it('sends nothing when nothing changed, also with an untouched new row', () => {
    expect(unsavedLines(saved.map(toDraft), saved)).toBeNull();
    expect(unsavedLines([...saved.map(toDraft), emptyLine(19)], saved)).toBeNull();
    expect(unsavedLines([], [])).toBeNull();
  });
  it('sends typed, changed and removed rows', () => {
    expect(unsavedLines([{ ...emptyLine(19), name: 'Neu', price: '250' }], [])).toMatchObject([{ name: 'Neu', price_cents: 25000 }]);
    expect(unsavedLines([{ ...toDraft(saved[0]), qty: '3' }], saved)).toMatchObject([{ id: 'l1', qty: 3 }]);
    expect(unsavedLines([], saved)).toEqual([]);
  });
  it('keeps a priced row without a name, so the server can say what is missing', () => {
    expect(unsavedLines([{ ...emptyLine(), price: '5' }], [])).toHaveLength(1);
  });
});
