import { finalizeOfflineEarnings } from '../lib/syncAdapter';

describe('syncAdapter local stub', () => {
  test('finalizeOfflineEarnings marks provisional as finalized', async () => {
    const res = await finalizeOfflineEarnings({ amount: 500, provisional: true });
    expect(res.finalized).toBe(true);
    expect(res.amount).toBe(500);
    expect(res.serverReference).toBe('local-stub');
  });

  test('supports delay option', async () => {
    const start = Date.now();
    const res = await finalizeOfflineEarnings({ amount: 1, provisional: true }, { delayMs: 50 });
    const elapsed = Date.now() - start;
    expect(elapsed).toBeGreaterThanOrEqual(45);
    expect(res.finalized).toBe(true);
  });
});
