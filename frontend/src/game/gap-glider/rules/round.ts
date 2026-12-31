import { createObstacle, hitsObstacle, obstacleSpeed } from './obstacles';
import type { Obstacle, RandomSource } from './obstacles';
import {
    CHARACTER_RADIUS,
    CHARACTER_START_Y,
    CHARACTER_X,
    GRAVITY,
    MAX_ADVANCE_SECONDS,
    MAX_FALL_VELOCITY,
    MAX_STEP_SECONDS,
    OBSTACLE_DISTANCE,
    OBSTACLE_WIDTH,
    PUSH_VELOCITY,
    WORLD_HEIGHT,
    WORLD_WIDTH
} from './settings';

// One game, from the start to the loss
export interface Round
{
    y: number; // centre of the character
    velocity: number;
    obstacles: Obstacle[];
    score: number;
    isOver: boolean;
}

export function createRound(random: RandomSource): Round
{
    return {
        y: CHARACTER_START_Y,
        velocity: 0,
        obstacles: [createObstacle(WORLD_WIDTH, random)],
        score: 0,
        isOver: false
    };
}

export function push(round: Round): Round
{
    return round.isOver ? round : { ...round, velocity: PUSH_VELOCITY };
}

export function advance(round: Round, seconds: number, random: RandomSource): Round
{
    // After a freeze or a hidden tab the game must continue from where it was, not jump far ahead
    let remaining = Math.min(seconds, MAX_ADVANCE_SECONDS);
    let current = round;

    // Short steps keep collisions reliable when the device draws few frames per second
    while (remaining > 0 && !current.isOver)
    {
        const dt = Math.min(remaining, MAX_STEP_SECONDS);

        current = step(current, dt, random);
        remaining -= dt;
    }

    return current;
}

function step(round: Round, dt: number, random: RandomSource): Round
{
    const { y, velocity } = moveCharacter(round, dt);
    const moved = moveObstacles(round.obstacles, obstacleSpeed(round.score) * dt, random);
    const obstacles = moved.map(markIfPassed);
    const newlyPassed = obstacles.filter((obstacle, index) => obstacle.passed && !moved[index].passed);

    return {
        y,
        velocity,
        obstacles,
        score: round.score + newlyPassed.length,
        isOver: touchesGround(y) || obstacles.some((obstacle) => hitsObstacle(y, obstacle))
    };
}

function moveCharacter(round: Round, dt: number): Pick<Round, 'y' | 'velocity'>
{
    const velocity = Math.min(MAX_FALL_VELOCITY, round.velocity + GRAVITY * dt);
    // The average of both velocities makes the movement independent of the step length
    const y = round.y + (round.velocity + velocity) / 2 * dt;

    if (y < CHARACTER_RADIUS)
    {
        return { y: CHARACTER_RADIUS, velocity: Math.max(0, velocity) };
    }

    return { y, velocity };
}

function moveObstacles(obstacles: Obstacle[], distance: number, random: RandomSource): Obstacle[]
{
    const moved = obstacles.map((obstacle) => ({ ...obstacle, x: obstacle.x - distance }));
    const last = moved[moved.length - 1];

    if (last.x <= WORLD_WIDTH - OBSTACLE_DISTANCE)
    {
        // Placed relative to the last one, so the spacing does not depend on the frame rate
        moved.push(createObstacle(last.x + OBSTACLE_DISTANCE, random));
    }

    return moved.filter((obstacle) => obstacle.x + OBSTACLE_WIDTH > 0);
}

function markIfPassed(obstacle: Obstacle): Obstacle
{
    const isBehind = obstacle.x + OBSTACLE_WIDTH < CHARACTER_X - CHARACTER_RADIUS;

    return isBehind ? { ...obstacle, passed: true } : obstacle;
}

function touchesGround(y: number): boolean
{
    return y + CHARACTER_RADIUS >= WORLD_HEIGHT;
}
