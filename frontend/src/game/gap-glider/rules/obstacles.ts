import {
    CHARACTER_RADIUS,
    CHARACTER_X,
    GAP_EDGE_MARGIN,
    GAP_HEIGHT,
    INITIAL_SPEED,
    MAX_SPEED,
    OBSTACLE_WIDTH,
    SPEED_STEP,
    WORLD_HEIGHT
} from './settings';

export type RandomSource = () => number; // in [0, 1), like Math.random

export interface Obstacle
{
    x: number; // left edge
    gapY: number; // centre of the gap
    passed: boolean;
}

export function createObstacle(x: number, random: RandomSource): Obstacle
{
    const highest = GAP_EDGE_MARGIN + GAP_HEIGHT / 2;
    const lowest = WORLD_HEIGHT - highest;

    return { x, gapY: highest + random() * (lowest - highest), passed: false };
}

export function obstacleSpeed(score: number): number
{
    return Math.min(MAX_SPEED, INITIAL_SPEED + SPEED_STEP * score);
}

export function hitsObstacle(characterY: number, obstacle: Obstacle): boolean
{
    const nearestX = Math.max(obstacle.x, Math.min(CHARACTER_X, obstacle.x + OBSTACLE_WIDTH));
    const distanceX = Math.abs(CHARACTER_X - nearestX);

    if (distanceX >= CHARACTER_RADIUS)
    {
        return false;
    }

    // The part of the circle that reaches the obstacle is lower than its full radius when only its side touches
    const halfHeight = Math.sqrt(CHARACTER_RADIUS ** 2 - distanceX ** 2);
    const gapTop = obstacle.gapY - GAP_HEIGHT / 2;
    const gapBottom = obstacle.gapY + GAP_HEIGHT / 2;

    return characterY - halfHeight < gapTop || characterY + halfHeight > gapBottom;
}
