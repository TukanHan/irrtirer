import { describe, expect, it } from 'vitest';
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
});
