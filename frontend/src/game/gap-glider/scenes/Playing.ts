import { Scene } from 'phaser';
import type { GameObjects } from 'phaser';
import { SCENE_READY } from '../../../gameContract';
import { advance, createRound, push } from '../rules/round';
import type { Round } from '../rules/round';
import { CHARACTER_X, GAP_HEIGHT, OBSTACLE_WIDTH, WORLD_HEIGHT } from '../rules/settings';
import { onPress } from './onPress';
import { addBackground, addLabel } from './scenery';

const CHARACTER_SIZE = 72;
const OBSTACLE_COLOR = 0x1f7a3d;

export class Playing extends Scene
{
    private round: Round;
    private obstacles: GameObjects.Graphics;
    private character: GameObjects.Image;
    private scoreLabel: GameObjects.Text;

    constructor ()
    {
        super('Playing');
    }

    create (): void
    {
        // Phaser reuses this object for every game, so everything must be reset here.
        // The press that starts the game is also the first push.
        this.round = push(createRound(Math.random));

        addBackground(this);
        this.obstacles = this.add.graphics();
        this.character = this.add.image(CHARACTER_X, this.round.y, 'star')
            .setDisplaySize(CHARACTER_SIZE, CHARACTER_SIZE);
        this.scoreLabel = addLabel(this, 90, '', 72);
        this.draw();

        onPress(this, () => {
            this.round = push(this.round);
        });

        this.game.events.emit(SCENE_READY, this);
    }

    update (_time: number, delta: number): void
    {
        this.round = advance(this.round, delta / 1000, Math.random);
        // Drawn before leaving, so the last score shown equals the final one
        this.draw();

        if (this.round.isOver)
        {
            this.scene.start('GameOver', { score: this.round.score });
        }
    }

    private draw (): void
    {
        this.character.setY(this.round.y);
        this.scoreLabel.setText(String(this.round.score));

        this.obstacles.clear().fillStyle(OBSTACLE_COLOR);

        for (const { x, gapY } of this.round.obstacles)
        {
            const gapTop = gapY - GAP_HEIGHT / 2;
            const gapBottom = gapY + GAP_HEIGHT / 2;

            this.obstacles.fillRect(x, 0, OBSTACLE_WIDTH, gapTop);
            this.obstacles.fillRect(x, gapBottom, OBSTACLE_WIDTH, WORLD_HEIGHT - gapBottom);
        }
    }
}
