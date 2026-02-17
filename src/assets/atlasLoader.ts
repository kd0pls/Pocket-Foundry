export type Candidate = { key: string; url: string };

export function preloadCandidateKeys(baseName: string): Candidate[] {
  // candidates in preferred order (webp, png)
  return [
    { key: `${baseName}-webp`, url: `/assets/atlases/${baseName}.webp` },
    { key: `${baseName}-png`, url: `/assets/atlases/${baseName}.png` }
  ];
}

export function selectAvailableTextureKey(scene: any, baseName: string): string | null {
  // Called from Scene.create() after loader has run — pick first texture that exists
  const webpKey = `${baseName}-webp`;
  const pngKey = `${baseName}-png`;
  if (scene.textures.exists(webpKey)) return webpKey;
  if (scene.textures.exists(pngKey)) return pngKey;
  return null;
}
