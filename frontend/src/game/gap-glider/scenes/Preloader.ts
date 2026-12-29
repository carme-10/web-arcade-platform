import { Scene } from 'phaser';

export class Preloader extends Scene
{
    constructor ()
    {
        super('Preloader');
    }

    preload (): void
    {
        this.load.setPath('assets');
        this.load.image('background', 'bg.png');
        this.load.image('star', 'star.png');
    }

    create (): void
    {
        this.scene.start('StartScreen');
    }
}
