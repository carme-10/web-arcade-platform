import { Scene } from 'phaser';
import { SCENE_READY } from '../../../gameContract';
import { onPress } from './onPress';
import { addBackground, addLabel } from './scenery';

const INPUT_LOCK_MS = 500;

export class GameOver extends Scene
{
    constructor ()
    {
        super('GameOver');
    }

    create ({ score }: { score: number }): void
    {
        addBackground(this);
        addLabel(this, 440, 'Game over', 88);
        addLabel(this, 600, `Score: ${score}`, 56);
        addLabel(this, 780, 'Press space, click or tap to play again', 32);

        // A press meant for the lost game must not start a new one by accident
        this.time.delayedCall(INPUT_LOCK_MS, () => {
            onPress(this, () => this.scene.start('Playing'));
        });

        this.game.events.emit(SCENE_READY, this);
    }
}
