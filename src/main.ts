import './styles.css';
import Phaser from 'phaser';
import GameScene from './game/GameScene';
import { onSessionStart } from './game/actions';
import { report } from './lib/error';
import './components/MainUI';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'app',
  scene: [GameScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

window.addEventListener('error', (ev) => {
  report(ev.error || ev.message || 'Unknown error');
});

window.addEventListener('load', () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const game = new Phaser.Game(config);
  onSessionStart();
});
