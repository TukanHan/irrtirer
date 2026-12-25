import { describe, expect, it } from 'vitest';
import { Rect } from '../../../core/models/math/rect.interface';
import { splitFrame } from './treemap';

const frame: Rect = { x: 10, y: -20, width: 100, height: 60 };

describe('splitFrame', () => {
    it('gives the whole frame to a single part', () => {
        expect(splitFrame(frame, [5])).toEqual([frame]);
    });

    it('returns parts proportional to the weights, in their order', () => {
        const areas = splitFrame(frame, [1, 3, 2]).map(({ width, height }) => width * height);

        expect(areas[0]).toBeCloseTo(1000);
        expect(areas[1]).toBeCloseTo(3000);
        expect(areas[2]).toBeCloseTo(2000);
    });

    it('splits a square into equal squares', () => {
        const parts = splitFrame({ x: 0, y: 0, width: 10, height: 10 }, [1, 1, 1, 1]);

        expect(parts).toEqual([
            { x: 0, y: 0, width: 5, height: 5 },
            { x: 0, y: 5, width: 5, height: 5 },
            { x: 5, y: 0, width: 5, height: 5 },
            { x: 5, y: 5, width: 5, height: 5 },
        ]);
    });
});
