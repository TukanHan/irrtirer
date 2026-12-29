import { describe, expect, it } from 'vitest';
import { Bounds } from '../math/bounds.model';
import { IVector } from '../math/vector.interface';
import { Vector } from '../math/vector.model';
import { Viewport } from './viewport.model';

const PIXELS_PER_CM = 96 / 2.54;

describe('Viewport', () => {
    it.each([
        { zoom: 1, description: 'in the natural size' },
        { zoom: 2, description: 'twice as large' },
        { zoom: 0.5, description: 'half as large' },
    ])('shows the world $description at zoom $zoom', ({ zoom }) => {
        const viewport = new Viewport(Vector.zero, zoom, { width: 800, height: 600 });

        const start = viewport.getViewportPosition({ x: 0, y: 0 });
        const end = viewport.getViewportPosition({ x: 1, y: 1 });

        expect(end.x - start.x).toBeCloseTo(PIXELS_PER_CM * zoom);
        expect(end.y - start.y).toBeCloseTo(PIXELS_PER_CM * zoom);
    });

    it('gives the place of a world rectangle on the canvas', () => {
        const viewport = new Viewport(Vector.zero, 2, { width: 800, height: 600 });

        const rect = viewport.getViewportRect({ x: 0, y: 0, width: 1, height: 3 });

        expect(rect.x).toBeCloseTo(400);
        expect(rect.y).toBeCloseTo(300);
        expect(rect.width).toBeCloseTo(PIXELS_PER_CM * 2);
        expect(rect.height).toBeCloseTo(PIXELS_PER_CM * 6);
    });

    it('gives the length on the canvas of a world length', () => {
        const viewport = new Viewport({ x: 3, y: -4 }, 2, { width: 800, height: 600 });

        expect(viewport.getViewportLength(3)).toBeCloseTo(PIXELS_PER_CM * 6);
    });

    describe('isInView', () => {
        const viewport = new Viewport({ x: 3, y: -4 }, 2, { width: 800, height: 600 });
        const { x: startX, y: startY } = viewport.startWorldPos;
        const { x: endX, y: endY } = viewport.endWorldPos;

        it.each([
            { place: 'inside', bounds: new Bounds(2, -5, 4, -3), expected: true },
            { place: 'larger than the view', bounds: new Bounds(startX - 1, startY - 1, endX + 1, endY + 1), expected: true },
            { place: 'unlimited', bounds: Bounds.unlimited, expected: true },
            { place: 'partly inside', bounds: new Bounds(startX - 1, startY - 1, startX + 1, startY + 1), expected: true },
            { place: 'touching the start corner', bounds: new Bounds(startX - 1, startY - 1, startX, startY), expected: true },
            { place: 'touching the end corner', bounds: new Bounds(endX, endY, endX + 1, endY + 1), expected: true },
            { place: 'on the left', bounds: new Bounds(startX - 2, -5, startX - 1, -3), expected: false },
            { place: 'on the right', bounds: new Bounds(endX + 1, -5, endX + 2, -3), expected: false },
            { place: 'above', bounds: new Bounds(2, startY - 2, 4, startY - 1), expected: false },
            { place: 'below', bounds: new Bounds(2, endY + 1, 4, endY + 2), expected: false },
        ])('is $expected for an area $place', ({ bounds, expected }) => {
            expect(viewport.isInView(bounds)).toBe(expected);
        });

        it.each([
            { distance: 49, expected: true },
            { distance: 51, expected: false },
        ])('is $expected for an area $distance px away with a margin of 50 px', ({ distance, expected }) => {
            const { x, y } = viewport.getWorldPosition({ x: -distance, y: -distance });

            expect(viewport.isInView(new Bounds(x - 1, y - 1, x, y), 50)).toBe(expected);
        });
    });

    describe('navigation', () => {
        const viewport = new Viewport({ x: 3, y: -4 }, 2, { width: 800, height: 600 });
        const point: IVector = { x: 200, y: 450 };

        function expectPosition(actual: IVector, expected: IVector): void {
            expect(actual.x).toBeCloseTo(expected.x);
            expect(actual.y).toBeCloseTo(expected.y);
        }

        it.each([{ zoom: 0.5 }, { zoom: 8 }])('keeps the world under the given point when zoomed to $zoom', ({ zoom }) => {
            const zoomed = viewport.zoomedAt(point, zoom);

            expect(zoomed.zoom).toBe(zoom);
            expect(zoomed.pxSize).toEqual(viewport.pxSize);
            expectPosition(zoomed.getWorldPosition(point), viewport.getWorldPosition(point));
        });

        it.each([
            { shape: 'wide', worldSize: { width: 100, height: 10 }, expected: { width: 100, height: 75 } },
            { shape: 'tall', worldSize: { width: 10, height: 60 }, expected: { width: 80, height: 60 } },
        ])('fits a whole $shape area at its fitting zoom', ({ worldSize, expected }) => {
            const { cmSize } = new Viewport(Vector.zero, viewport.getFittingZoom(worldSize), viewport.pxSize);

            expect(cmSize.width).toBeCloseTo(expected.width);
            expect(cmSize.height).toBeCloseTo(expected.height);
        });

        it.each([{ zoom: 0.01 }, { zoom: 2 }, { zoom: 2.000_000_1 }, { zoom: 500 }])(
            'moves from its own view to the given one at zoom $zoom',
            ({ zoom }) => {
                const position: IVector = { x: 40, y: 25 };

                const start = viewport.movedTowards(position, zoom, 0);
                const end = viewport.movedTowards(position, zoom, 1);

                expectPosition(start.position, viewport.position);
                expect(start.zoom).toBeCloseTo(viewport.zoom);
                expectPosition(end.position, position);
                expect(end.zoom).toBeCloseTo(zoom);
            },
        );

        it('keeps one point of the screen in place on the way to another position and zoom', () => {
            const target = viewport.zoomedAt(point, 50);

            const halfway = viewport.movedTowards(target.position, target.zoom, 0.5);

            expect(halfway.zoom).toBeCloseTo(10);
            expectPosition(halfway.getWorldPosition(point), viewport.getWorldPosition(point));
        });

        it('moves evenly when the zoom stays the same', () => {
            const halfway = viewport.movedTowards({ x: 13, y: 6 }, viewport.zoom, 0.5);

            expect(halfway.zoom).toBe(viewport.zoom);
            expectPosition(halfway.position, { x: 8, y: 1 });
        });

        it('moves the world by the given distance on the screen', () => {
            const moved = viewport.movedBy({ x: 30, y: -20 });

            expect(moved.zoom).toBe(viewport.zoom);
            expect(moved.pxSize).toEqual(viewport.pxSize);
            expectPosition(moved.getWorldPosition({ x: 230, y: 430 }), viewport.getWorldPosition(point));
        });
    });
});
