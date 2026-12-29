import { describe, expect, it } from 'vitest';
import { createObstacle, hitsObstacle, obstacleSpeed } from './obstacles';

describe('createObstacle', () => {
    it.each([
        { random: 0, gapY: 290 },
        { random: 0.5, gapY: 640 },
        { random: 0.999999, gapY: 990 }
    ])('puts the centre of the gap at $gapY for the random value $random', ({ random, gapY }) => {
        const obstacle = createObstacle(720, () => random);

        expect(obstacle.x).toBe(720);
        expect(obstacle.passed).toBe(false);
        expect(obstacle.gapY).toBeCloseTo(gapY, 2);
    });
});

describe('obstacleSpeed', () => {
    it.each([
        { score: 0, speed: 240 },
        { score: 1, speed: 246 },
        { score: 20, speed: 360 },
        { score: 100, speed: 360 }
    ])('is $speed units/s at score $score', ({ score, speed }) => {
        expect(obstacleSpeed(score)).toBe(speed);
    });
});

describe('hitsObstacle', () => {
    // The gap goes from y 470 to 810. The character's circle is at x 200 with radius 30.
    it.each([
        { situation: 'centred in the gap', x: 140, y: 640, expected: false },
        { situation: 'just inside the top of the gap', x: 140, y: 501, expected: false },
        { situation: 'touching the upper part', x: 140, y: 499, expected: true },
        { situation: 'just inside the bottom of the gap', x: 140, y: 779, expected: false },
        { situation: 'touching the lower part', x: 140, y: 781, expected: true },
        { situation: 'far before the obstacle', x: 600, y: 100, expected: false },
        { situation: 'far after the obstacle', x: -100, y: 100, expected: false },
        { situation: 'touching the front of the upper part', x: 229, y: 100, expected: true },
        { situation: 'touching the back of the lower part', x: 51, y: 1100, expected: true },
        // 25 units away horizontally, the circle reaches only 16.6 units up or down
        { situation: 'near an upper corner that only a square would hit', x: 225, y: 490, expected: false },
        { situation: 'near a lower corner that only a square would hit', x: 225, y: 790, expected: false },
        { situation: 'over a corner that the circle hits', x: 225, y: 485, expected: true }
    ])('returns $expected when $situation', ({ x, y, expected }) => {
        const obstacle = { x, gapY: 640, passed: false };

        expect(hitsObstacle(y, obstacle)).toBe(expected);
    });
});
