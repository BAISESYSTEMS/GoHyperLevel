// Reserve the four-pixel focus outline and two pixels of breathing room on each edge.
export function viewOffset(start: number, end: number, low: number, high: number) {
  if (start < low + 6) return Math.floor(start - low - 6);
  if (end > high - 6) return Math.ceil(end - high + 6);
  return 0;
}
