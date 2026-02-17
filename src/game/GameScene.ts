import Phaser from 'phaser';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  preload() {
    // small remote sprite used only for prototype/demo
    this.load.image('logo', 'https://labs.phaser.io/assets/sprites/phaser3-logo.png');
  }

  create() {
    this.cameras.main.setBackgroundColor('#1e1e2f');

    const logo = this.add.image(this.scale.width / 2, this.scale.height / 2, 'logo');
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
