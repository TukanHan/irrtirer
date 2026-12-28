import { describe, expect, it } from 'vitest';
import { Bounds, CanvasObject, Vector } from 'active-canvas';
import { ClosedContourObject } from './closed-contour-object';
import { OpenedContourObject } from './opened-contour-object';
import { TriangulatedContourObject } from './triangulated-contour-object';

const vertices = [new Vector(1, -2), new Vector(5, 0), new Vector(3, 7)];

describe('Contour objects', () => {
    it.each<{ name: string; object: CanvasObject }>([
        { name: 'ClosedContourObject', object: new ClosedContourObject(vertices, '#ffffff') },
        { name: 'OpenedContourObject', object: new OpenedContourObject(vertices, 0, '#ffffff') },
        { name: 'TriangulatedContourObject', object: new TriangulatedContourObject([], vertices, '#ffffff') },
    ])('$name has bounds containing all its vertices', ({ object }) => {
        expect(object.getBounds()).toEqual(new Bounds(1, -2, 5, 7));
    });
});
