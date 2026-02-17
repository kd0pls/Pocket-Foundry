// Example TexturePacker configuration (used when TexturePacker CLI is available)
// This file documents the intended settings for atlas generation.
module.exports = {
  texturePackerCLI: 'TexturePacker',
  input: 'src/assets/raw',
  output: 'public/assets/atlases',
  options: {
    "format": "json-array",
    "trim-mode": "Trim",
    "scale": 1,
    "texture_format": "png",
    "algorithm": "MaxRects",
    "max-width": 2048,
    "max-height": 2048
  }
};
