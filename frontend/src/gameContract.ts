import type { Game } from 'phaser';

// Contract between the site and every game (issue #5):
// - A game exports a `StartGame` function. The site calls it to open the game,
//   and calls `game.destroy(true)` on the returned instance to close it.
// - A game emits its events on its own `game.events`, never on a shared emitter,
//   so two games can never receive each other's events.
export type StartGame = (parent: HTMLElement) => Game;

// Emitted with the scene as its only argument, once the scene is created.
// Phaser uses `game.events` for its internal events too: the `arcade:` prefix avoids clashes.
export const SCENE_READY = 'arcade:scene-ready';
