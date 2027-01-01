import { describe, expect, it } from 'vitest';
import { Vector } from 'active-canvas';
import { getEdgeCrossings } from './edge-crossings';

const topLeft = new Vector(0, 0);
const topRight = new Vector(4, 0);
const bottomRight = new Vector(4, 4);
const bottomLeft = new Vector(0, 4);

describe('getEdgeCrossings', () => {
    it.each([
        { name: 'no vertices', vertices: [] },
        { name: 'a single edge', vertices: [topLeft, topRight] },
        { name: 'a triangle', vertices: [topLeft, topRight, bottomRight] },
        { name: 'a square', vertices: [topLeft, topRight, bottomRight, bottomLeft] },
    ])('finds nothing in $name', ({ vertices }) => {
        expect(getEdgeCrossings(vertices)).toEqual([]);
    });

    it.each([
        { name: 'two crossed edges', vertices: [topLeft, bottomRight, topRight, bottomLeft], edges: [0, 2], point: new Vector(2, 2) },
        { name: 'a crossed closing edge', vertices: [topLeft, topRight, bottomLeft, bottomRight], edges: [1, 3], point: new Vector(2, 2) },
        { name: 'a vertex touching an edge', vertices: [topLeft, topRight, bottomRight, new Vector(2, 0)], edges: [0, 2], point: new Vector(2, 0) },
        {
            name: 'overlapping edges',
            vertices: [topLeft, topRight, bottomRight, new Vector(3, 0), new Vector(1, 0), bottomLeft],
            edges: [0, 3],
            point: new Vector(3, 0),
        },
    ])('finds the place of $name', ({ vertices, edges, point }) => {
        expect(getEdgeCrossings(vertices)).toContainEqual({ edges, point });
    });
});
