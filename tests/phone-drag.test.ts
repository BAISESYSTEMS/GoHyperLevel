import { describe, expect, it } from 'vitest';
import { clampSpot } from '../web/src/pages/phone-drag';

const size = { w: 54, h: 54 };
const view = { w: 390, h: 844 };

describe('phone button position', () => {
  it('keeps a spot that fits', () => expect(clampSpot({ right: 100, bottom: 200 }, size, view)).toEqual({ right: 100, bottom: 200 }));
  it('never leaves the screen', () => {
    expect(clampSpot({ right: -50, bottom: -50 }, size, view)).toEqual({ right: 8, bottom: 8 });
    expect(clampSpot({ right: 5000, bottom: 5000 }, size, view)).toEqual({ right: 328, bottom: 726 });
  });
});
