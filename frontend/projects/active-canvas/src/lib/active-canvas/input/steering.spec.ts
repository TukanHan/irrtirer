import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Vector } from '../../geometry/vector';
import { Steering } from './steering';

describe('Steering', () => {
    const right: Vector = { x: 1, y: 0 };

    let movement: Vector;
    let zoomRatio: number;
    let steering: Steering;

    beforeEach(() => {
        vi.useFakeTimers({ toFake: ['performance'] });
        movement = Vector.zero;
        zoomRatio = 1;
        steering = new Steering((stepMovement, stepZoomRatio) => {
            movement = Vector.add(movement, stepMovement);
            zoomRatio *= stepZoomRatio;
        });
    });

    afterEach(() => {
        vi.useRealTimers();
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
        steering.steer(right, 0);
        advanceFrames(20);
        const { x: movementWhenReleased } = movement;

        steering.steer(Vector.zero, 0);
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
            steering.steer(right, 1);
            advanceFrames(frameCount, frameDuration);

            return { x: movement.x, zoomRatio };
        }

        const onSlowScreen = moveForFrames(12, 16);
        const onFastScreen = moveForFrames(32, 6);

        expect(onFastScreen.x).toBeCloseTo(onSlowScreen.x);
        expect(onFastScreen.zoomRatio).toBeCloseTo(onSlowScreen.zoomRatio);
    });

    it('moves also when steered for less than a frame', () => {
        steering.steer(right, 0);
        vi.advanceTimersByTime(10);
        steering.steer(Vector.zero, 0);
        finishMotion();

        expect(movement.x).toBeCloseTo(-10, 0);
    });

    it.each([
        { zoomDirection: 1, expected: 1.1 },
        { zoomDirection: -1, expected: 1 / 1.1 },
    ])('zooms by about a tenth in a short tap in the direction $zoomDirection', ({ zoomDirection, expected }) => {
        steering.steer(Vector.zero, zoomDirection);
        vi.advanceTimersByTime(80);
        steering.steer(Vector.zero, 0);
        finishMotion();

        expect(zoomRatio).toBeCloseTo(expected, 2);
    });

    it('ends at once when stopped', () => {
        steering.steer(right, 1);
        advanceFrames(1);
        const movementWhenStopped = movement;

        steering.stop();
        advanceFrames(1);

        expect(steering.isMoving()).toBe(false);
        expect(movement).toBe(movementWhenStopped);
    });
});
