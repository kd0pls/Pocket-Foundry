import { migrateIfNeeded } from '../lib/saveManager';
import type { SaveV1, SaveV2, Blueprint } from '../types/save';

test('migrate v1 -> v2 preserves blueprints and sets lastSavedAt', () => {
  const bp: Blueprint = { id: 'bp1', name: 'Test', createdAt: new Date().toISOString(), data: { foo: 'bar' } };

  const saveV1: SaveV1 = {
    saveVersion: 1,
    playerId: 'player-1',
    blueprints: [bp],
    progression: { level: 3 }
  };

  const migrated = migrateIfNeeded(saveV1) as SaveV2;
  expect(migrated.saveVersion).toBe(2);
  expect(migrated.blueprints).toHaveLength(1);
  expect(migrated.blueprints[0].id).toBe('bp1');
  expect(typeof migrated.lastSavedAt).toBe('string');
});

test('migrate no-op for v2', () => {
  const saveV2: SaveV2 = {
    saveVersion: 2,
    playerId: 'p2',
    blueprints: [],
    progression: { level: 0 },
    lastSavedAt: new Date().toISOString()
  };
  const out = migrateIfNeeded(saveV2);
  expect(out.saveVersion).toBe(2);
});
