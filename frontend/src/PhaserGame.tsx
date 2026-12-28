import { ForwardedRef, forwardRef, useLayoutEffect, useRef } from 'react';
import { SCENE_READY, StartGame } from './gameContract';

export interface IRefPhaserGame
{
    game: Phaser.Game | null;
    scene: Phaser.Scene | null;
}

interface IProps
{
    // `start` and `ref` must be stable references: an inline arrow function for either would restart the game on every render
    start: StartGame;
    currentActiveScene?: (scene_instance: Phaser.Scene) => void
}

function assignRef(ref: ForwardedRef<IRefPhaserGame>, value: IRefPhaserGame | null)
{
    if (typeof ref === 'function')
    {
        ref(value);
    } else if (ref)
    {
        ref.current = value;
    }
}

export const PhaserGame = forwardRef<IRefPhaserGame, IProps>(function PhaserGame({ start, currentActiveScene }, ref)
{
    const container = useRef<HTMLDivElement>(null);
    const game = useRef<Phaser.Game | null>(null);

    useLayoutEffect(() =>
    {
        if (!container.current)
        {
            return;
        }

        const instance = start(container.current);

        game.current = instance;
        assignRef(ref, { game: instance, scene: null });

        return () =>
        {
            instance.destroy(true);
            game.current = null;
            // The parent must not reach a closed game
            assignRef(ref, null);
        }
    }, [start, ref]);

    // Must stay a layout effect declared after the one above: React runs them in order,
    // so the game already exists when the listener is added.
    useLayoutEffect(() =>
    {
        const instance = game.current;

        if (!instance)
        {
            return;
        }

        const handleSceneReady = (scene: Phaser.Scene) =>
        {
            assignRef(ref, { game: instance, scene });
            currentActiveScene?.(scene);
        };

        instance.events.on(SCENE_READY, handleSceneReady);

        return () =>
        {
            // `destroy` only clears the game's listeners on the next frame, so remove ours here.
            // React runs both cleanups in the same synchronous pass: no event can arrive in between.
            instance.events.off(SCENE_READY, handleSceneReady);
        }
        // `start` is not read here, but a new `start` means a new game to listen to
    }, [start, currentActiveScene, ref]);

    return (
        <div ref={container}></div>
    );

});
