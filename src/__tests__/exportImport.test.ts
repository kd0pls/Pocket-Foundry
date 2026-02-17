import { exportJSON, migrateIfNeeded } from '../lib/saveManager';

describe('export/import round-trip (pure validation)', () => {
  test('export then migrate preserves blueprints and progression', () => {
    const sample = {
      saveVersion: 2,
      playerId: 'p1',
      blueprints: [{ id: 'bp1', name: 'widget' }],
      progression: { level: 3 },
      lastSavedAt: new Date().toISOString()
    } as any;

    const json = exportJSON(sample);
    const parsed = JSON.parse(json);
    const migrated = migrateIfNeeded(parsed as any) as any;

    expect(migrated.blueprints).toHaveLength(1);
    expect(migrated.blueprints[0].id).toBe('bp1');
    expect(migrated.progression.level).toBe(3);
  });
});
