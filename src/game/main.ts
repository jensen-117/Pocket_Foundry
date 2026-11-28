import { AUTO, Game, Scale } from 'phaser';
import { H, W } from './presentation/presentation.js';
import { PresentationScene } from './presentation/PresentationScene';

const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    width: W,
    height: H,
    backgroundColor: '#0f0f0f',
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH
    },
    scene: [PresentationScene]
};

const StartGame = (parent: string) => new Game({ ...config, parent });

export default StartGame;
