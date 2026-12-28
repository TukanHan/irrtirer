import { describe, expect, it } from 'vitest';
import { Bounds } from './bounds.model';

describe('Bounds', () => {
    it('contains all the given points', () => {
        const points = [
            { x: 1, y: -2 },
            { x: -3, y: 5 },
            { x: 0, y: 7 },
        ];

        expect(Bounds.ofPoints(points)).toEqual(new Bounds(-3, -2, 1, 7));
    });
});
