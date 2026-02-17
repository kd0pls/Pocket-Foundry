# Phase 02 Plan 02: Offline earnings & anti-tamper — Summary

**One-liner:** Client-side offline earnings with soft-cap + anti-tamper heuristics and sync hooks to defer authoritative finalization to server.

## Outcome
- Implemented `computeOfflineEarnings` with soft-cap and diminishing returns
- Added conservative time-tamper detection heuristics and `allowClientFinalization` gate
- Added `syncAdapter` local-mode stub to finalize provisional rewards
- Unit tests cover earnings behavior, tamper detection, and sync stub

## Files changed / added
- src/simulation/offline.ts (new)
- src/lib/antiTamper.ts (new)
- src/lib/syncAdapter.ts (new)
- src/__tests__/offline.test.ts (new)
- src/__tests__/antiTamper.test.ts (new)
- src/__tests__/syncAdapter.test.ts (new)

## Commits
- bf9c8b0 — feat(02-02): implement offline earnings calculation and provisional formatting
- f24217f — feat(02-02): add time-tamper detection heuristics
- e1f3c9a — feat(02-02): add syncAdapter hooks (local-mode stub)

## Decisions made
- Use conservative, test-covered heuristics for tamper detection (median * multiplier) to minimize false positives.
- Client must treat offline rewards as `provisional` until server finalize; local stub provided for dev/testing.

## Deviations from plan
- None functionally significant — implemented as written. (Saved UI integration deferred to later plan.)

## Verification
- Unit tests added and passing for all new modules.
- Manual check: simulate large time gap → UI should mark earnings provisional (covered by unit tests).

## Next steps / Ready-for
- Execute 02-03 (Save export/import + CI migration validator)

**Duration:** ~ (see git timestamps)
