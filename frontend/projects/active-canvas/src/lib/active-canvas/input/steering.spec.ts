import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Vector } from '../../geometry/vector';
import { Steering } from './steering';

describe('Steering', () => {
    const right: Vector = { x: 1, y: 0 };
    const center: Vector = { x: 400, y: 300 };
    const cursor: Vector = { x: 200, y: 450 };

    let movement: Vector;
    let zoomRatio: number;
    let zoomPoint: Vector | null;
    let isMotionReduced: boolean;
    let steering: Steering;

    beforeEach(() => {
        vi.useFakeTimers({ toFake: ['performance'] });
        movement = Vector.zero;
        zoomRatio = 1;
        zoomPoint = null;
        isMotionReduced = false;
        vi.stubGlobal('matchMedia', () => ({ matches: isMotionReduced }));
        steering = new Steering((stepMovement, stepZoomRatio, stepZoomPoint) => {
            movement = Vector.add(movement, stepMovement);
            zoomRatio *= stepZoomRatio;
            zoomPoint = stepZoomPoint;
        });
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    function advanceFrames(frameCount: number, frameDuration: number = 16): void {
        for (let i = 0; i < frameCount; i++) {
            vi.advanceTimersByTime(frameDuration);
            steering.advance();
        }
    }

    function finishMotion(): void {
        while (steering.isMoving()) {
            advanceFrames(1);
        }
    }

    it('moves the world against the direction until released, then slows down', () => {
        steering.steer(right, 0, center);
        advanceFrames(20);
        const { x: movementWhenReleased } = movement;

        steering.steer(Vector.zero, 0, center);
        finishMotion();

        expect(movementWhenReleased).toBeLessThan(0);
        expect(movement.x).toBeLessThan(movementWhenReleased);
        expect(movement.y).toBeCloseTo(0);
        expect(zoomRatio).toBe(1);
    });

    it('has the same pace regardless of the frame rate', () => {
        function moveForFrames(frameCount: number, frameDuration: number): { x: number; zoomRatio: number } {
            movement = Vector.zero;
            zoomRatio = 1;
            steering.stop();
            steering.steer(right, 1, center);
            advanceFrames(frameCount, frameDuration);

            return { x: movement.x, zoomRatio };
        }

        const onSlowScreen = moveForFrames(12, 16);
        const onFastScreen = moveForFrames(32, 6);

        expect(onFastScreen.x).toBeCloseTo(onSlowScreen.x);
        expect(onFastScreen.zoomRatio).toBeCloseTo(onSlowScreen.zoomRatio);
    });

    it('moves also when steered for less than a frame', () => {
        steering.steer(right, 0, center);
        vi.advanceTimersByTime(10);
        steering.steer(Vector.zero, 0, center);
        finishMotion();

        expect(movement.x).toBeCloseTo(-10, 0);
    });

    it.each([
        { zoomDirection: 1, expected: 1.17 },
        { zoomDirection: -1, expected: 1 / 1.17 },
    ])('zooms by about a sixth in a short tap in the direction $zoomDirection', ({ zoomDirection, expected }) => {
        steering.steer(Vector.zero, zoomDirection, center);
        vi.advanceTimersByTime(80);
        steering.steer(Vector.zero, 0, center);
        finishMotion();

        expect(zoomRatio).toBeCloseTo(expected, 2);
    });

    describe('pushing the zoom', () => {
        it.each([{ ratio: 1.5 }, { ratio: 0.5 }])('gradually zooms by the ratio $ratio around the given point', ({ ratio }) => {
            steering.pushZoom(cursor, ratio);
            advanceFrames(1);
            const partOfWay = Math.log(zoomRatio) / Math.log(ratio);
            finishMotion();

            expect(partOfWay).toBeGreaterThan(0);
            expect(partOfWay).toBeLessThan(1);
            expect(zoomRatio).toBeCloseTo(ratio, 10);
            expect(zoomPoint).toBe(cursor);
        });

        it('adds up pushes made during the motion', () => {
            for (let i = 0; i < 3; i++) {
                steering.pushZoom(cursor, 2);
                advanceFrames(1);
            }
            finishMotion();

            expect(zoomRatio).toBeCloseTo(8, 10);
        });

        it('loses nothing of very small pushes', () => {
            for (let i = 0; i < 100; i++) {
                steering.pushZoom(cursor, 1.0002);
                finishMotion();
            }

            expect(zoomRatio).toBeCloseTo(1.0002 ** 100, 10);
        });

        it('goes on around its own point while the zoom is steered around another', () => {
            const zoomPoints = new Set<Vector>();
            steering = new Steering((_, __, stepZoomPoint) => zoomPoints.add(stepZoomPoint));

            steering.pushZoom(cursor, 1.5);
            steering.steer(right, 1, center);
            advanceFrames(1);

            expect(zoomPoints).toEqual(new Set([center, cursor]));
        });

        it('happens at once when reduced motion is preferred', () => {
            isMotionReduced = true;

            steering.pushZoom(cursor, 1.5);

            expect(zoomRatio).toBe(1.5);
            expect(steering.isMoving()).toBe(false);
        });
    });

    it('ends at once when stopped', () => {
        steering.steer(right, 1, center);
        advanceFrames(1);
        const movementWhenStopped = movement;

        steering.stop();
        advanceFrames(1);

        expect(steering.isMoving()).toBe(false);
        expect(movement).toBe(movementWhenStopped);
    });
});
