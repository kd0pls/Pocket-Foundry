export type ProvisionalEarnings = {
  amount: number;
  provisional: boolean;
  reason?: string;
};

/**
 * Compute offline earnings with a soft cap and diminishing returns.
 * - lastTickMs: timestamp of last active tick (ms)
 * - nowMs: current timestamp (ms)
 * - baseRatePerHour: baseline earnings per hour for the player
 *
 * Behavior:
 * - linear up to `softMaxHours` (default 24h)
 * - after softMaxHours, additional hours apply diminishing returns (sqrt)
 * - hardCapHours prevents unlimited gain (default 168h / 7 days)
 */
export function computeOfflineEarnings(
  lastTickMs: number,
  nowMs: number,
  baseRatePerHour: number,
  opts?: { softMaxHours?: number; hardCapHours?: number }
): number {
  const softMaxHours = opts?.softMaxHours ?? 24;
  const hardCapHours = opts?.hardCapHours ?? 168; // 7 days

  if (nowMs <= lastTickMs) return 0;
  const deltaMs = nowMs - lastTickMs;
  const deltaHours = Math.min(deltaMs / (1000 * 60 * 60), hardCapHours);

  if (deltaHours <= softMaxHours) {
    return baseRatePerHour * deltaHours;
  }

  // linear for the soft cap, diminishing returns afterwards (sqrt curve)
  const linearPart = baseRatePerHour * softMaxHours;
  const extraHours = deltaHours - softMaxHours;
  const diminishing = baseRatePerHour * Math.sqrt(extraHours); // sublinear growth
  return Math.max(0, linearPart + diminishing);
}

export function formatProvisionalEarnings(amount: number): ProvisionalEarnings {
  return {
    amount,
    provisional: true,
    reason: 'pending_server_finalization'
  };
}

export default {
  computeOfflineEarnings,
  formatProvisionalEarnings
};
