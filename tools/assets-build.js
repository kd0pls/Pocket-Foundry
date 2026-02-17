/*
  Minimal deterministic assets builder for prototype.
  - Generates a tiny PNG (1x1) into public/assets/atlases/
  - Produces manifest.json listing available files
  - Intended as a reproducible placeholder until TexturePacker integration is added
*/
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'public', 'assets', 'atlases');
fs.mkdirSync(outDir, { recursive: true });

// 1x1 transparent PNG (base64)
const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=';
const pngBuffer = Buffer.from(pngBase64, 'base64');

const files = [
  { name: 'logo.png', data: pngBuffer },
  // For prototype we write the same bytes under .webp as a presence marker.
  { name: 'logo.webp', data: pngBuffer }
];

for (const f of files) {
  fs.writeFileSync(path.join(outDir, f.name), f.data);
}

const manifest = {
  generatedAt: new Date().toISOString(),
  atlases: [
    { name: 'logo', formats: ['webp', 'png'], files: ['logo.webp', 'logo.png'] }
  ]
};
fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2));

console.log('Assets built to', outDir);
process.exit(0);
