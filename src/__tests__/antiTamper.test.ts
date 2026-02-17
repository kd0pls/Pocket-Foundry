import { detectTimeTamper, allowClientFinalization, median } from '../lib/antiTamper';

describe('antiTamper heuristics', () => {
  test('median helper works', () => {
    expect(median([1, 3, 2])).toBe(2);
    expect(median([1, 2, 3, 4])).toBe(2.5);
  });

  test('detects large absolute jump as suspect', () => {
    const dayMs = 24 * 60 * 60 * 1000;
    expect(detectTimeTamper(dayMs + 1000, [60000, 60000, 60000])).toBe(true);
  });

  test('detects outlier vs session median', () => {
    const history = [60_000, 65_000, 58_000, 62_000]; // ~1min deltas
    const observed = 10 * 60_000; // 10 minutes
    expect(detectTimeTamper(observed, history, { multiplier: 5 })).toBe(true);
    expect(detectTimeTamper(observed, history, { multiplier: 20 })).toBe(false);
  });

  test('allowClientFinalization blocks when suspect true', () => {
    expect(allowClientFinalization(true)).toBe(false);
    expect(allowClientFinalization(false)).toBe(true);
  });
});
