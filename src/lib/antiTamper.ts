/**
 * Simple heuristics for detecting improbable clock jumps.
 * Keep heuristics conservative and test-covered.
 */

export function median(values: number[]): number {
  if (!values || values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) return (sorted[mid - 1] + sorted[mid]) / 2;
  return sorted[mid];
}

/**
 * Detect time tamper based on session delta history and the observed delta.
 * - If observedDelta is an extreme outlier (> multiplier * median(history)) → suspect
 * - Also treat very large absolute jumps (e.g., > 24 hours) as suspect
 */
export function detectTimeTamper(
  observedDeltaMs: number,
  sessionDeltaHistoryMs: number[] = [],
  opts?: { multiplier?: number; absoluteThresholdMs?: number }
): boolean {
  const multiplier = opts?.multiplier ?? 8; // conservative
  const absoluteThresholdMs = opts?.absoluteThresholdMs ?? 24 * 60 * 60 * 1000; // 24h

  if (observedDeltaMs <= 0) return false;
  if (observedDeltaMs >= absoluteThresholdMs) return true;

  const med = median(sessionDeltaHistoryMs) || (60 * 1000); // default 1 minute
  return observedDeltaMs > med * multiplier;
}

/**
 * Whether client-side finalization of valuable rewards should be allowed.
 * If `suspect` is true, block finalization for safety.
 */
export function allowClientFinalization(suspect: boolean): boolean {
  return !suspect;
}

export default { detectTimeTamper, allowClientFinalization, median };
