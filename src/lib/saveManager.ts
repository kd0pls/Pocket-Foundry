import { db } from './db';
import type { SaveAny, SaveV1, SaveV2 } from '../types/save';

/*
  saveManager responsibilities (prototype):
  - save/load top-level save (single-player prototype)
  - export/import JSON
  - migrate saved JSON using pure migration helpers (testable in Node)
*/

export async function save(saveObj: SaveAny) {
  // persist latest save in `meta` store under key "latestSave"
  await db.meta.put({ key: 'latestSave', value: saveObj }, 'latestSave');
}

export async function load(): Promise<SaveAny | null> {
  const row = await db.meta.get('latestSave');
  if (!row || !row.value) return null;

  const save = row.value as SaveAny;
  const migrated = migrateIfNeeded(save);
  // write back migrated save if version changed
  if (migrated.saveVersion !== save.saveVersion) {
    await save(migrated);
  }
  return migrated;
}

export function exportJSON(save: SaveAny): string {
  return JSON.stringify(save);
}

export async function importJSON(json: string): Promise<SaveAny> {
  const parsed = JSON.parse(json) as SaveAny;
  const migrated = migrateIfNeeded(parsed);
  await save(migrated);
  return migrated;
}

/* Pure migration runner — keep migrations deterministic and testable */
export function migrateIfNeeded(save: SaveAny): SaveV1 | SaveV2 {
  let cur = save as SaveAny;

  if ((cur as any).saveVersion === undefined) {
    // assume v1 if missing
    (cur as any).saveVersion = 1;
  }

  if (cur.saveVersion === 1) {
    // example migration v1 -> v2: add `lastSavedAt` timestamp
    const s1 = cur as SaveV1;
    const migrated: SaveV2 = {
      saveVersion: 2,
      playerId: s1.playerId,
      blueprints: s1.blueprints || [],
      progression: s1.progression || { level: 0 },
      lastSavedAt: new Date().toISOString()
    };
    return migrated;
  }

  // already latest (v2)
  return cur as SaveV2;
}

export default {
  save,
  load,
  exportJSON,
  importJSON,
  migrateIfNeeded
};
