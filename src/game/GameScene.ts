import Phaser from 'phaser';
import { selectAvailableTextureKey, preloadCandidateKeys } from '../assets/atlasLoader';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  preload() {
    // Attempt to load local atlas assets (WebP → PNG) and also a remote fallback
    const candidates = preloadCandidateKeys('logo');
    for (const c of candidates) {
      this.load.image(c.key, c.url);
    }

    // Always request remote fallback so we have at least one working texture
    this.load.image('logo-remote', 'https://labs.phaser.io/assets/sprites/phaser3-logo.png');
  }

  create() {
    this.cameras.main.setBackgroundColor('#1e1e2f');

    const chosenKey = selectAvailableTextureKey(this, 'logo');
    const textureKeyToUse = chosenKey ?? 'logo-remote';

    const logo = this.add.image(this.scale.width / 2, this.scale.height / 2, textureKeyToUse);
    logo.setScale(0.3);

    const fpsText = this.add.text(8, 8, '', { font: '14px monospace', color: '#ffffff' });
    this.time.addEvent({
      delay: 250,
      loop: true,
      callback: () => {
        const fps = Math.round(this.game.loop.actualFps || 0);
        fpsText.setText(`FPS: ${fps}`);
      }
    });
  }
}
