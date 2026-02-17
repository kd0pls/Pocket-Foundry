import { computeOfflineEarnings, formatProvisionalEarnings } from '../simulation/offline';

describe('offline earnings', () => {
  const baseRate = 100; // units per hour
  const now = Date.now();

  test('small gap -> linear earnings', () => {
    const last = now - 2 * 60 * 60 * 1000; // 2 hours ago
    const out = computeOfflineEarnings(last, now, baseRate);
    expect(Math.round(out)).toBe(200);
  });

  test('large gap -> capped softMax linear then diminishing', () => {
    const last = now - 72 * 60 * 60 * 1000; // 72 hours
    const out = computeOfflineEarnings(last, now, baseRate);
    // should be > softMaxHours * baseRate (24*100 = 2400) but < linear 72*100
    expect(out).toBeGreaterThan(24 * baseRate);
    expect(out).toBeLessThan(72 * baseRate);
  });

  test('zero or negative delta returns 0', () => {
    expect(computeOfflineEarnings(now, now, baseRate)).toBe(0);
    expect(computeOfflineEarnings(now + 1000, now, baseRate)).toBe(0);
  });

  test('formatProvisionalEarnings returns provisional flag', () => {
    const p = formatProvisionalEarnings(123);
    expect(p.provisional).toBe(true);
    expect(p.amount).toBe(123);
    expect(p.reason).toMatch(/pending/);
  });
});
