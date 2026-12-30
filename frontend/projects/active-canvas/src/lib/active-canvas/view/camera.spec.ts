import { signal, WritableSignal } from '@angular/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Bounds } from '../../geometry/bounds';
import { Vector } from '../../geometry/vector';
import { Viewport } from '../../viewport/viewport';
import { Camera } from './camera';

const CANVAS_SIZE = { width: 800, height: 600 };
const FRAME_DURATION_MS = 16;

describe('Camera', () => {
    const cursor: Vector = { x: 200, y: 450 };
    const area = new Bounds(90, -31, 100, -29);
    const areaCenter: Vector = { x: 95, y: -30 };
    const areaZoom = 800 / ((11 * 96) / 2.54);

    let isMotionReduced: boolean;
    let zoomLimits: WritableSignal<{ minZoom: number; maxZoom: number }>;
    let requestFrame: () => void;
    let camera: Camera;

    beforeEach(() => {
        isMotionReduced = false;
        vi.stubGlobal('matchMedia', () => ({ matches: isMotionReduced }));
        vi.useFakeTimers({ toFake: ['performance'] });
        zoomLimits = signal({ minZoom: 0.001, maxZoom: 1000 });
        requestFrame = vi.fn();
        camera = new Camera(zoomLimits, requestFrame);
        camera.resize(CANVAS_SIZE);
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    function advanceFrames(frameCount: number, frameDuration: number = FRAME_DURATION_MS): void {
        for (let i = 0; i < frameCount; i++) {
            vi.advanceTimersByTime(frameDuration);
            camera.advance();
        }
    }

    function finishMotion(): void {
        while (camera.isMoving()) {
            advanceFrames(1);
        }
    }

    function expectPosition(actual: Vector, expected: Vector): void {
        expect(actual.x).toBeCloseTo(expected.x);
        expect(actual.y).toBeCloseTo(expected.y);
    }

    function expectAreaShown({ position, zoom }: Viewport): void {
        expectPosition(position, areaCenter);
        expect(zoom).toBeCloseTo(areaZoom, 6);
    }

    describe('zooming', () => {
        it('gradually reaches the target', () => {
            const zooms: number[] = [];

            camera.zoom(cursor, 1.5);
            while (camera.isMoving()) {
                advanceFrames(1);
                zooms.push(camera.viewport().zoom);
            }

            expect(zooms.length).toBeGreaterThan(5);
            expect(zooms).toEqual([...zooms].sort((a, b) => a - b));
            expect(zooms[0]).toBeLessThan(1.5);
            expect(zooms.at(-1)).toBe(1.5);
        });

        it('returns to the same view after the same steps back', () => {
            const position: Vector = { x: 3, y: -4 };
            camera.setView(2, position);

            [0.9, 0.8, 1 / 0.8, 1 / 0.9].forEach((zoomRatio) => {
                camera.zoom(cursor, zoomRatio);
                advanceFrames(1);
            });
            finishMotion();

            expect(camera.viewport().zoom).toBeCloseTo(2, 10);
            expectPosition(camera.viewport().position, position);
        });

        it('adds steps made during the animation to its target', () => {
            for (let i = 0; i < 3; i++) {
                camera.zoom(cursor, 2);
                advanceFrames(1);
            }
            finishMotion();

            expect(camera.viewport().zoom).toBeCloseTo(8, 10);
        });

        it('has the same pace regardless of the frame rate', () => {
            function zoomAfterFrames(frameCount: number, frameDuration: number): number {
                camera.setView(1);
                camera.zoom(cursor, 1.5);
                advanceFrames(frameCount, frameDuration);

                return camera.viewport().zoom;
            }

            const zoomOnSlowScreen = zoomAfterFrames(6, 16);
            const zoomOnFastScreen = zoomAfterFrames(16, 6);

            expect(zoomOnSlowScreen).toBeGreaterThan(1);
            expect(zoomOnSlowScreen).toBeLessThan(1.5);
            expect(zoomOnFastScreen).toBeCloseTo(zoomOnSlowScreen, 10);
        });

        it.each([
            { limit: 'maximum', zoomRatio: 1000, expected: 5 },
            { limit: 'minimum', zoomRatio: 0.001, expected: 0.5 },
        ])('stops at the $limit', ({ zoomRatio, expected }) => {
            zoomLimits.set({ minZoom: 0.5, maxZoom: 5 });

            camera.zoom(cursor, zoomRatio);
            finishMotion();

            expect(camera.viewport().zoom).toBe(expected);
        });

        it('happens at once when reduced motion is preferred', () => {
            isMotionReduced = true;

            camera.zoom(cursor, 1.5);

            expect(camera.viewport().zoom).toBe(1.5);
            expect(camera.isMoving()).toBe(false);
        });
    });

    describe('zooming at the center', () => {
        it('happens at once and keeps the position', () => {
            camera.setView(2, { x: 3, y: -4 });

            camera.zoomAtCenter(1.5);

            expect(camera.viewport().zoom).toBe(3);
            expectPosition(camera.viewport().position, { x: 3, y: -4 });
            expect(camera.isMoving()).toBe(false);
        });

        it.each([
            { limit: 'maximum', zoomRatio: 1000, expected: 5 },
            { limit: 'minimum', zoomRatio: 0.001, expected: 0.5 },
        ])('stops at the $limit', ({ zoomRatio, expected }) => {
            zoomLimits.set({ minZoom: 0.5, maxZoom: 5 });

            camera.zoomAtCenter(zoomRatio);

            expect(camera.viewport().zoom).toBe(expected);
        });

        it('adds up with an ongoing zoom animation', () => {
            camera.zoom(cursor, 1.5);
            advanceFrames(1);

            camera.zoomAtCenter(2);
            finishMotion();

            expect(camera.viewport().zoom).toBeCloseTo(3, 10);
        });
    });

    describe('showing an area', () => {
        it('has the same pace regardless of the frame rate', () => {
            function travelForFrames(frameCount: number, frameDuration: number): Viewport {
                camera.setView(1, Vector.zero);
                camera.showArea(area);
                advanceFrames(frameCount, frameDuration);

                return camera.viewport();
            }

            const viewOnSlowScreen = travelForFrames(12, 16);
            const viewOnFastScreen = travelForFrames(32, 6);

            expect(viewOnSlowScreen.zoom).toBeGreaterThan(1);
            expect(viewOnSlowScreen.zoom).toBeLessThan(areaZoom);
            expect(viewOnFastScreen.zoom).toBeCloseTo(viewOnSlowScreen.zoom, 10);
            expectPosition(viewOnFastScreen.position, viewOnSlowScreen.position);
        });

        it('happens at once when reduced motion is preferred', () => {
            isMotionReduced = true;

            camera.showArea(area);

            expectAreaShown(camera.viewport());
            expect(camera.isMoving()).toBe(false);
        });

        it.each([
            { limit: 'maximum', shownArea: new Bounds(-0.001, -0.001, 0.001, 0.001), expected: 5 },
            { limit: 'minimum', shownArea: new Bounds(-1000, -1000, 1000, 1000), expected: 0.5 },
        ])('stops at the $limit zoom', ({ shownArea, expected }) => {
            zoomLimits.set({ minZoom: 0.5, maxZoom: 5 });

            camera.showArea(shownArea);
            finishMotion();

            expect(camera.viewport().zoom).toBe(expected);
        });

        it('centers a single point at the current zoom', () => {
            camera.setView(3);

            camera.showArea(new Bounds(5, 6, 5, 6));
            finishMotion();

            expect(camera.viewport().zoom).toBe(3);
            expectPosition(camera.viewport().position, { x: 5, y: 6 });
        });

        it.each([
            { description: 'the area is empty', shownArea: Bounds.ofPoints([]), canvasSize: CANVAS_SIZE },
            { description: 'the area is unlimited', shownArea: Bounds.unlimited, canvasSize: CANVAS_SIZE },
            { description: 'the canvas has no size', shownArea: area, canvasSize: { width: 0, height: 0 } },
        ])('leaves the view as it is when $description', ({ shownArea, canvasSize }) => {
            camera.resize(canvasSize);
            const viewport = camera.viewport();

            camera.showArea(shownArea);

            expect(requestFrame).not.toHaveBeenCalled();
            expect(camera.viewport()).toBe(viewport);
        });

        it('requests no frame when the area is already shown', () => {
            camera.showArea(area);
            finishMotion();
            vi.mocked(requestFrame).mockClear();

            camera.showArea(area);

            expect(requestFrame).not.toHaveBeenCalled();
        });

        it('turns to another area from the current view', () => {
            camera.showArea(new Bounds(-100, 0, -80, 20));
            advanceFrames(10);
            const viewBefore = camera.viewport();

            camera.showArea(area);
            const viewAfter = camera.viewport();
            finishMotion();

            expect(viewAfter).toBe(viewBefore);
            expectAreaShown(camera.viewport());
        });

        it('gives way to zooming from the current view', () => {
            camera.showArea(area);
            advanceFrames(10);
            const { zoom } = camera.viewport();
            const pointedPosition = camera.viewport().getWorldPosition(cursor);

            camera.zoom(cursor, 1.5);
            finishMotion();

            expect(camera.viewport().zoom).toBeCloseTo(zoom * 1.5, 10);
            expectPosition(camera.viewport().getWorldPosition(cursor), pointedPosition);
        });

        it.each<{ change: string; apply: () => void }>([
            { change: 'panned', apply: () => camera.pan({ x: 10, y: 0 }) },
            { change: 'zoomed at the center', apply: () => camera.zoomAtCenter(1.5) },
        ])('ends when the camera is $change', ({ apply }) => {
            camera.showArea(area);
            advanceFrames(1);

            apply();

            expect(camera.isMoving()).toBe(false);
        });

        it('takes over from zooming', () => {
            camera.zoom(cursor, 1.5);
            advanceFrames(1);

            camera.showArea(area);
            finishMotion();

            expectAreaShown(camera.viewport());
        });
    });

    describe.each<{ motion: string; start: () => void; target: number }>([
        { motion: 'zooming', start: () => camera.zoom(cursor, 1.5), target: 1.5 },
        { motion: 'showing an area', start: () => camera.showArea(area), target: areaZoom },
    ])('interrupted $motion', ({ start, target }) => {
        beforeEach(() => {
            start();
            advanceFrames(1);
        });

        it.each<{ interruption: string; interrupt: () => void }>([
            { interruption: 'stopped', interrupt: () => camera.stop() },
            { interruption: 'given a view', interrupt: () => camera.setView(2, { x: 3, y: -4 }) },
        ])('ends when the camera is $interruption', ({ interrupt }) => {
            interrupt();
            const viewport = camera.viewport();
            advanceFrames(1);

            expect(camera.viewport()).toBe(viewport);
        });

        it('reaches its target after a resize', () => {
            camera.resize({ ...CANVAS_SIZE });
            finishMotion();

            expect(camera.viewport().zoom).toBeCloseTo(target, 6);
        });
    });
});
