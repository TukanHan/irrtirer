import { describe, expect, it, vi } from 'vitest';
import { Viewport } from '../models/canvas/viewport.model';
import { GridObject } from './grid-object.model';

describe('GridObject', () => {
    it.each([
        { zoom: 1, expected: [1, 0.8, 0.66, 0.33] },
        { zoom: 1 / 5.5, expected: [1, 0.73, 0.495, 0.165] },
        { zoom: 0.1, expected: [1, 0.66, 0.33, 0] },
    ])('calculates line alphas for zoom $zoom', ({ zoom, expected }) => {
        const alphas = GridObject.calculateGridAlphasForZoom(1, zoom);

        alphas.forEach((alpha, index) => expect(alpha).toBeCloseTo(expected[index]));
    });

    it.each([
        { place: 'at the world origin', zoom: 1, position: { x: 0, y: 0 } },
        { place: 'far away and very close', zoom: 1_000_000_000, position: { x: 10_000_000_000, y: -10_000_000_000 } },
    ])('draws a limited number of lines $place', ({ zoom, position }) => {
        const ctx = document.createElement('canvas').getContext('2d')!;
        const stroke = vi.spyOn(ctx, 'stroke').mockClear();

        new GridObject().drawObject(ctx, new Viewport(position, zoom, { width: 800, height: 600 }));

        expect(stroke.mock.calls.length).toBeLessThan(1000);
    });
});
