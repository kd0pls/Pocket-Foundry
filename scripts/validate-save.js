const { spawnSync } = require('child_process');

// Run the migration + export/import related tests to validate save migrations
console.log('Running migration validator (Jest) — this will run migration-related tests');
const res = spawnSync('npm', ['test', '--', 'migrations.test.ts', 'exportImport.test.ts'], { stdio: 'inherit' });
if (res.status !== 0) {
  console.error('Migration validation failed');
  process.exit(res.status || 1);
}
console.log('Migration validation OK');
