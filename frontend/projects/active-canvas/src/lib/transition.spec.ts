import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Transition } from './transition';

describe('Transition', () => {
    let isMotionReduced: boolean;
    let transition: Transition;

    beforeEach(() => {
        isMotionReduced = false;
        vi.stubGlobal('matchMedia', () => ({ matches: isMotionReduced }));
        vi.useFakeTimers({ toFake: ['performance'] });
        transition = new Transition();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    it('is off and still at the beginning', () => {
        expect(transition.getStrength()).toBe(0);
        expect(transition.isRunning()).toBe(false);
    });

    it('gradually reaches the full strength', () => {
        transition.switchTo(true);
        expect(transition.getStrength()).toBe(0);
        expect(transition.isRunning()).toBe(true);

        vi.advanceTimersByTime(100);
        expect(transition.getStrength()).toBeCloseTo(0.5);

        vi.advanceTimersByTime(100);
        expect(transition.getStrength()).toBe(1);
        expect(transition.isRunning()).toBe(false);
    });

    it('returns from the current point when turned back halfway', () => {
        transition.switchTo(true);
        vi.advanceTimersByTime(100);

        transition.switchTo(false);
        expect(transition.getStrength()).toBeCloseTo(0.5);

        vi.advanceTimersByTime(100);
        expect(transition.getStrength()).toBe(0);
        expect(transition.isRunning()).toBe(false);
    });

    it('does not start again when switched to the same state', () => {
        transition.switchTo(true);
        vi.advanceTimersByTime(200);

        transition.switchTo(true);

        expect(transition.isRunning()).toBe(false);
    });

    it('changes at once when reduced motion is preferred', () => {
        isMotionReduced = true;

        transition.switchTo(true);

        expect(transition.getStrength()).toBe(1);
        expect(transition.isRunning()).toBe(false);
    });
});
