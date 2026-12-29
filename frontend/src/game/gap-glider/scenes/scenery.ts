import type { GameObjects, Scene } from 'phaser';
import { WORLD_HEIGHT, WORLD_WIDTH } from '../rules/settings';

export function addBackground(scene: Scene): GameObjects.Image
{
    // The size is set here so that the image file can have any pixel size
    return scene.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'background')
        .setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
}

export function addLabel(scene: Scene, y: number, text: string, fontSize: number): GameObjects.Text
{
    return scene.add.text(WORLD_WIDTH / 2, y, text, {
        fontFamily: 'Arial Black', fontSize, color: '#ffffff',
        stroke: '#000000', strokeThickness: 8,
        align: 'center', wordWrap: { width: WORLD_WIDTH - 40 }
    }).setOrigin(0.5);
}
