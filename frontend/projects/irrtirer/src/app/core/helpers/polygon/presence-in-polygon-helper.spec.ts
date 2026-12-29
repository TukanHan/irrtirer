import { describe, expect, it } from 'vitest';
import { Vector } from 'active-canvas';
import { PresenceInPoligonHelper } from './presence-in-polygon-helper';

describe('PresenceInPoligonHelper', () => {
    const diamond = [new Vector(0, -1), new Vector(1, 0), new Vector(0, 1), new Vector(-1, 0)];
    const concave = [new Vector(-2, -2), new Vector(0, 0), new Vector(2, -2), new Vector(2, 2), new Vector(-2, 2)];

    it.each([
        { place: 'inside', vertices: diamond, point: new Vector(0.2, 0.3), expected: true },
        { place: 'inside, level with a vertex', vertices: diamond, point: new Vector(0, 0), expected: true },
        { place: 'outside, level with a vertex', vertices: diamond, point: new Vector(-2, 0), expected: false },
        { place: 'outside, level with the top vertex', vertices: diamond, point: new Vector(-2, -1), expected: false },
        { place: 'in a corner of the bounding box', vertices: diamond, point: new Vector(0.9, 0.9), expected: false },
        { place: 'in an arm of a concave polygon', vertices: concave, point: new Vector(-1.5, -1), expected: true },
        { place: 'in the notch of a concave polygon', vertices: concave, point: new Vector(0, -1), expected: false },
    ])('finds a point $place: $expected', ({ vertices, point, expected }) => {
        expect(PresenceInPoligonHelper.isPointInsidePolygon(vertices, point)).toBe(expected);
    });
});
