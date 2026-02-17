const fs = require('fs');
const path = require('path');
const outDir = path.join(__dirname, '..', 'public', 'assets', 'atlases');
const required = ['logo.png', 'logo.webp', 'manifest.json'];
let ok = true;
for (const r of required) {
  const p = path.join(outDir, r);
  if (!fs.existsSync(p)) {
    console.error('Missing asset:', r);
    ok = false;
  } else {
    console.log('Found:', r);
  }
}
process.exit(ok ? 0 : 2);
