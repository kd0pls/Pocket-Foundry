# Phase 02 Plan 01: Dexie schema + save manager — Summary

**One-liner:** Implemented a Dexie-based local-first save system with typed save schema, a pure migration runner (v1→v2 example), and migration unit tests — blueprints persist across migrations.

## What I built
- `src/lib/db.ts` — `Dexie` database with stores: `players`, `progression`, `blueprints`, `meta`
- `src/types/save.d.ts` — typed save shapes (v1, v2) and `Blueprint` type
- `src/lib/saveManager.ts` — `save`, `load`, `exportJSON`, `importJSON`, and `migrateIfNeeded` (pure, testable)
- `src/__tests__/migrations.test.ts` — unit tests validating v1→v2 migration and blueprint preservation
- App bootstrap reads persisted save on startup (`src/main.ts`)

## Files created / modified
- `src/lib/db.ts`, `src/lib/saveManager.ts`, `src/types/save.d.ts`
- `src/__tests__/migrations.test.ts`
- `src/main.ts` (attempts to load persisted save on startup)

## Commits
- 8bce887 — feat(02-01): add Dexie schema, saveManager + migration runner, migration tests

## Verification performed (automated)
- `npm test` → migration unit tests passed locally
- `migrateIfNeeded` is pure and tested (no IndexedDB required for unit tests)

## How you can verify (human)
1. Run `npm test` — migration tests should pass
2. In browser: use devtools to call `saveManager.save(...)` in console (Dexie-backed) and refresh — `saveManager.load()` will return migrated save
3. Export/import via `saveManager.exportJSON` / `importJSON` round-trip preserves Blueprints

## Deviations / Notes
- Migration runner is intentionally pure to make unit testing deterministic (avoids IndexedDB in Node test env).
- `tools/assets-build` placeholder remains; Dexie Cloud / server-sync deferred to Phase 04.

## Next steps
- 02-02: Offline earnings + anti-tamper heuristics (implement background earning simulation)
- 02-03: Save export/import + CI migration validation (further tests)

---
**Completed:** Phase 02 — Plan 01
**Date:** 2026-02-17
