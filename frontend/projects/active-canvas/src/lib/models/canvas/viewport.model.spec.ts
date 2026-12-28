import { describe, expect, it } from 'vitest';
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

        it('moves the world by the given distance on the screen', () => {
            const moved = viewport.movedBy({ x: 30, y: -20 });

            expect(moved.zoom).toBe(viewport.zoom);
            expect(moved.pxSize).toEqual(viewport.pxSize);
            expectPosition(moved.getWorldPosition({ x: 230, y: 430 }), viewport.getWorldPosition(point));
        });
    });
});
