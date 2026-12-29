import { AUTO, Game, Scale } from 'phaser';
import type { StartGame } from '../../gameContract';
import { WORLD_HEIGHT, WORLD_WIDTH } from './rules/settings';
import { GameOver } from './scenes/GameOver';
import { Playing } from './scenes/Playing';
import { Preloader } from './scenes/Preloader';
import { StartScreen } from './scenes/StartScreen';

const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    width: WORLD_WIDTH,
    height: WORLD_HEIGHT,
    backgroundColor: '#000000',
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH,
        // Phaser's default, written out because the layout depends on it:
        // the parent has no size of its own, and this makes it fill the page
        expandParent: true
    },
    // Smoothing caps the elapsed time, which would make the game slower on slow devices
    fps: { smoothStep: false },
    scene: [
        Preloader,
        StartScreen,
        Playing,
        GameOver
    ]
};

export const start: StartGame = (parent) => {

    return new Game({ ...config, parent });

}
