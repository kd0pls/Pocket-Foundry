import type { ProvisionalEarnings } from '../simulation/offline';

/**
 * Local-mode sync adapter stub. In production this would call backend endpoints
 * to reconcile provisional rewards. For local-mode tests we resolve immediately
 * (or after a configurable delay) and mark results as finalized.
 */

export type FinalizedResult = {
  amount: number;
  finalized: boolean;
  serverReference?: string;
};

export async function finalizeOfflineEarnings(
  provisional: ProvisionalEarnings,
  opts?: { delayMs?: number }
): Promise<FinalizedResult> {
  const delay = opts?.delayMs ?? 0;
  if (delay > 0) await new Promise((r) => setTimeout(r, delay));

  // Local stub: accept provisional earnings but mark as finalized
  return {
    amount: provisional.amount,
    finalized: true,
    serverReference: 'local-stub'
  };
}

export async function onSync() {
  // placeholder for future backend calls
  return { ok: true };
}

export default { finalizeOfflineEarnings, onSync };
