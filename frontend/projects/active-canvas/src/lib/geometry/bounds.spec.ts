import { describe, expect, it } from 'vitest';
import { Bounds } from './bounds';

describe('Bounds', () => {
    it('contains all the given points', () => {
        const points = [
            { x: 1, y: -2 },
            { x: -3, y: 5 },
            { x: 0, y: 7 },
        ];

        expect(Bounds.ofPoints(points)).toEqual(new Bounds(-3, -2, 1, 7));
    });

    it('contains all the given areas', () => {
        const areas = [new Bounds(0, 0, 2, 3), new Bounds(-4, 1, 1, 9)];

        expect(Bounds.ofAreas(areas)).toEqual(new Bounds(-4, 0, 2, 9));
    });

    it.each([
        { ratio: 3, expected: new Bounds(-2, 4, 10, 10) },
        { ratio: 0.5, expected: new Bounds(3, 6.5, 5, 7.5) },
    ])('keeps its center when scaled by $ratio', ({ ratio, expected }) => {
        expect(new Bounds(2, 6, 6, 8).scaledBy(ratio)).toEqual(expected);
    });

    it('converts to a rectangle with the same corners', () => {
        expect(new Bounds(-3, -2, 1, 7).toRect()).toEqual({ x: -3, y: -2, width: 4, height: 9 });
    });
});
