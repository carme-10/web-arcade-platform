import { Scenes } from 'phaser';
import type { Scene } from 'phaser';

// Calls `handler` once per press, anywhere in the window, until the scene closes.
// It uses browser events because Phaser can count one tap outside the canvas twice (Safari),
// and takes a space bar held across a scene change for a new press.
export function onPress(scene: Scene, handler: () => void): void
{
    const listeners = new AbortController();
    const { signal } = listeners;
    // The parent fills the window, so the empty bands around the canvas count too
    const parent: HTMLElement = scene.scale.parent;

    parent.addEventListener('pointerdown', (event) => {
        if (event.button === 0)
        {
            handler();
        }
    }, { signal });

    window.addEventListener('keydown', (event) => {
        if (event.code !== 'Space')
        {
            return;
        }

        // The space bar scrolls the page by default
        event.preventDefault();

        if (!event.repeat)
        {
            handler();
        }
    }, { signal });

    const stop = () => listeners.abort();

    scene.events.once(Scenes.Events.SHUTDOWN, stop);
    // Closing the whole game emits only DESTROY: without this the `window` listener would stay
    scene.events.once(Scenes.Events.DESTROY, stop);
}
