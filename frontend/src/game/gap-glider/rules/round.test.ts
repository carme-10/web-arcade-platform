import { describe, expect, it } from 'vitest';
import type { RandomSource } from './obstacles';
import { advance, createRound, push } from './round';
import type { Round } from './round';

const FRAME = 1 / 60;
const middle: RandomSource = () => 0.5; // gap centre at y 640

function roundWith(changes: Partial<Round>): Round
{
    return { ...createRound(middle), ...changes };
}

function repeating(values: number[]): RandomSource
{
    let index = 0;

    return () => values[index++ % values.length];
}

describe('the character', () => {
    it('falls faster and faster without a press', () => {
        const start = createRound(middle);

        const first = advance(start, FRAME, middle);
        const second = advance(first, FRAME, middle);

        expect(first.y).toBeGreaterThan(start.y);
        expect(second.y - first.y).toBeGreaterThan(first.y - start.y);
    });

    it.each([
        { state: 'falling', velocity: 900 },
        { state: 'still', velocity: 0 },
        { state: 'rising', velocity: -500 }
    ])('moves up with the same velocity when pushed while $state', ({ velocity }) => {
        const start = roundWith({ velocity });

        const pushed = push(start);
        const moved = advance(pushed, FRAME, middle);

        expect(pushed.velocity).toBe(-760);
        expect(moved.y).toBeLessThan(start.y);
    });

    it('never falls faster than the maximum', () => {
        const start = roundWith({ y: 100, velocity: 890 });

        const moved = advance(start, 0.1, middle);

        expect(moved.velocity).toBe(900);
    });

    it('stops at the top edge while the round goes on', () => {
        const start = roundWith({ y: 35, velocity: -760 });

        const moved = advance(start, FRAME, middle);

        expect(moved).toMatchObject({ y: 30, velocity: 0, isOver: false });
    });

    it('ends the round when it touches the ground', () => {
        const start = roundWith({ y: 1245, velocity: 900 });

        const moved = advance(start, FRAME, middle);

        expect(moved.isOver).toBe(true);
    });
});

describe('obstacles', () => {
    it.each([
        { situation: 'touches the upper part', y: 300, isOver: true },
        { situation: 'flies through the gap', y: 640, isOver: false },
        { situation: 'touches the lower part', y: 1000, isOver: true }
    ])('leave isOver $isOver when the character $situation', ({ y, isOver }) => {
        const start = roundWith({ y, obstacles: [{ x: 140, gapY: 640, passed: false }] });

        const moved = advance(start, FRAME, middle);

        expect(moved.isOver).toBe(isOver);
    });

    it('give exactly one point each, once', () => {
        // The right edge is 1 unit away from being behind the character
        const start = roundWith({ obstacles: [{ x: 51, gapY: 640, passed: false }] });

        const passed = advance(start, FRAME, middle);
        const later = advance(passed, FRAME, middle);

        expect(start.score).toBe(0);
        expect(passed.score).toBe(1);
        expect(later.score).toBe(1);
    });

    it('move faster after points were scored', () => {
        const distanceAt = (score: number): number => {
            const start = roundWith({ score });

            return start.obstacles[0].x - advance(start, FRAME, middle).obstacles[0].x;
        };

        expect(distanceAt(0)).toBeCloseTo(240 * FRAME);
        expect(distanceAt(5)).toBeCloseTo(270 * FRAME);
    });

    it('follow each other 480 units apart, each with the next random gap', () => {
        const random = repeating([0, 0.5]);
        const start = createRound(random);
        start.obstacles[0].x = 241;

        const moved = advance(start, FRAME, random);

        expect(moved.obstacles.map(({ gapY }) => gapY)).toEqual([290, 640]);
        expect(moved.obstacles[1].x - moved.obstacles[0].x).toBeCloseTo(480);
    });

    it('disappear once they are entirely past the left edge', () => {
        const start = roundWith({
            obstacles: [{ x: -119, gapY: 640, passed: true }, { x: 361, gapY: 640, passed: false }]
        });

        const moved = advance(start, FRAME, middle);

        expect(moved.obstacles).toHaveLength(1);
        expect(moved.obstacles[0].x).toBeCloseTo(357);
    });
});

describe('a new round', () => {
    it('starts from the initial state after a round with points', () => {
        const previous = advance(roundWith({ obstacles: [{ x: 51, gapY: 640, passed: false }] }), FRAME, middle);

        const next = createRound(middle);
        const moved = advance(next, FRAME, middle);

        expect(previous.score).toBe(1);
        expect(next).toEqual({
            y: 640,
            velocity: 0,
            obstacles: [{ x: 720, gapY: 640, passed: false }],
            score: 0,
            isOver: false
        });
        expect(720 - moved.obstacles[0].x).toBeCloseTo(240 * FRAME);
    });
});

describe('a round that is over', () => {
    it.each([
        { name: 'advance', action: (round: Round) => advance(round, FRAME, middle) },
        { name: 'push', action: push }
    ])('is not changed by $name', ({ action }) => {
        const over = roundWith({ isOver: true, score: 3 });

        expect(action(over)).toEqual(over);
    });
});

describe('elapsed time', () => {
    it('is capped, so a long pause does not move the game far ahead', () => {
        const start = push(createRound(middle));

        expect(advance(start, 10, middle)).toEqual(advance(start, 0.1, middle));
    });

    it('gives the same result at 60 and 144 updates per second', () => {
        const POSITION_TOLERANCE = 1; // units
        const DURATION = 8; // seconds
        // In twelfths of a second: a whole number of updates at both rates, so presses happen at the same moments
        const presses = [3, 11, 18, 26, 33, 39, 47, 55, 64, 72, 79, 84, 92];
        const play = (updatesPerSecond: number): Round => {
            const random = repeating([0.5, 0.4, 0.6, 0.45, 0.55, 0.5]);
            const pressUpdates = new Set(presses.map((press) => press * updatesPerSecond / 12));
            let round = createRound(random);

            for (let update = 0; update < DURATION * updatesPerSecond; update++)
            {
                round = advance(pressUpdates.has(update) ? push(round) : round, 1 / updatesPerSecond, random);
            }

            return round;
        };

        const slow = play(60);
        const fast = play(144);

        expect(slow.isOver).toBe(false);
        expect(fast.isOver).toBe(false);
        expect(slow.score).toBeGreaterThan(0);
        expect(fast.score).toBe(slow.score);
        expect(Math.abs(fast.y - slow.y)).toBeLessThan(POSITION_TOLERANCE);
        expect(fast.obstacles).toHaveLength(slow.obstacles.length);
        fast.obstacles.forEach((obstacle, index) => {
            expect(Math.abs(obstacle.x - slow.obstacles[index].x)).toBeLessThan(POSITION_TOLERANCE);
        });
    });
});

describe('every gap can be reached', () => {
    const LOWEST = 0.999999;
    const STEP = 1 / 20; // seconds
    const DURATION = 30; // seconds

    // Tries pressing and not pressing from every state, merging the ones that are almost equal
    function nextStates(states: Round[], random: RandomSource): Round[]
    {
        const alive = states
            .flatMap((round) => [round, push(round)])
            .map((round) => advance(round, STEP, random))
            .filter((round) => !round.isOver);
        const byState = new Map(alive.map((round) => [
            `${Math.round(round.y / 12)}/${Math.round(round.velocity / 60)}`,
            round
        ]));

        return [...byState.values()];
    }

    it.each([
        { heights: [0, LOWEST], score: 0 },
        { heights: [LOWEST, 0], score: 0 },
        { heights: [0, LOWEST], score: 20 },
        { heights: [LOWEST, 0], score: 20 }
    ])('with gaps alternating between $heights from score $score', ({ heights, score }) => {
        let created = 0;
        // All states of a step share the same obstacles, so they must all get the same random value
        const random: RandomSource = () => heights[created % heights.length];
        let states: Round[] = [{ ...createRound(random), score }];
        created++;

        for (let elapsed = 0; elapsed < DURATION && states.length > 0; elapsed += STEP)
        {
            const lastX = states[0].obstacles[states[0].obstacles.length - 1].x;
            states = nextStates(states, random);
            const obstacles = states[0]?.obstacles ?? [];

            // The last obstacle only moves left, so a last one further right is a new one
            if (obstacles.length > 0 && obstacles[obstacles.length - 1].x > lastX)
            {
                created++;
            }
        }

        expect(states.length).toBeGreaterThan(0);
    });
});

// Handwritten tests
describe('a collision', () => {
    it('ends the round and keeps the score', () => {
        // Arrange
        const start = roundWith({
            y: 300,
            score: 3,
            obstacles: [{ x: 140, gapY: 640, passed: false }]
            // Overlaps the character horizontally; its gap goes from y 470 to 810, so y 300 is in the upper part
        });

        // Act
        const crashed = advance(start, FRAME, middle);

        // Assert
        expect(crashed.isOver).toBe(true);
        expect(crashed.score).toBe(3);
    });
});

describe('the top edge', () => {
    it('lets the character fall again after stopping it', () => {
        // Arrange
        const start = roundWith({
            y: 35,
            velocity: -760
        });

        // Act
        const stopped = advance(start, FRAME, middle); // reaches the top edge, which resets the velocity to 0
        const falling = advance(stopped, FRAME, middle);

        // Assert
        expect(stopped.y).toBe(30);
        expect(falling.y).toBeGreaterThan(stopped.y);
    });
});
