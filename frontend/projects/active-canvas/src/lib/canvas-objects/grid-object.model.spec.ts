import { describe, expect, it } from 'vitest';
import { GridObject } from './grid-object.model';

describe('GridObject', () => {
    it.each([
        { zoom: 1, expected: [1, 0.8, 0.66, 0.33] },
        { zoom: 5.5, expected: [1, 0.73, 0.495, 0.165] },
        { zoom: 10, expected: [1, 0.66, 0.33, 0] },
    ])('calculates line alphas for zoom $zoom', ({ zoom, expected }) => {
        const alphas = GridObject.calculateGridAlphasForZoom(1, zoom);

        alphas.forEach((alpha, index) => expect(alpha).toBeCloseTo(expected[index]));
    });
});
