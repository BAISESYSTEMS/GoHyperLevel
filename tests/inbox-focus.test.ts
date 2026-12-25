import { describe, expect, it } from 'vitest';
import { viewOffset } from '../web/src/pages/inboxFocus';

describe('Inbox view focus clearance', () => {
  it.each([
    [289.5, 464.3, 17, 293, 178], // Tab towards the end of a horizontal rail
    [-18.2, 109.8, 17, 293, -42], // Shift+Tab back to the start
    [572, 616, 150, 617, 5], // button fits but its outline would be clipped
    [150, 194, 150, 625, -6],
    [156, 619, 150, 625, 0], // exact clearance at both edges
    [200, 244, 150, 625, 0],
  ])('scrolls [%s, %s] in [%s, %s] by %s pixels', (start, end, low, high, expected) => {
    const delta = viewOffset(start, end, low, high);
    expect(delta).toBe(expected);
    expect(viewOffset(start - delta, end - delta, low, high)).toBe(0);
  });
});
