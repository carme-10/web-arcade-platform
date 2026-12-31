import { Scene } from 'phaser';
import { SCENE_READY } from '../../../gameContract';
import { onPress } from './onPress';
import { addBackground, addLabel } from './scenery';

export class StartScreen extends Scene
{
    constructor ()
    {
        super('StartScreen');
    }

    create (): void
    {
        addBackground(this);
        addLabel(this, 480, 'Gap Glider', 88);
        addLabel(this, 700, 'Press space, click or tap to start', 32);

        onPress(this, () => this.scene.start('Playing'));

        this.game.events.emit(SCENE_READY, this);
    }
}
