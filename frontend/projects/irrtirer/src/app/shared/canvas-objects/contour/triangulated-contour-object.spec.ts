import { describe, expect, it, vi } from 'vitest';
import { Vector, Viewport } from 'active-canvas';
import { Triangle } from '../../../core/models/math/triangle.model';
import { TriangulatedContourObject } from './triangulated-contour-object';

const viewport = new Viewport(new Vector(0, 0), 1, { width: 800, height: 600 });

const contour = [new Vector(1, 1), new Vector(5, 2), new Vector(6, 7), new Vector(2, 6)];
const [topLeft, topRight, bottomRight, bottomLeft] = contour;

function createTriangle(a: Vector, b: Vector, c: Vector): Triangle {
    return Object.assign(new Triangle(), { a, b, c });
}

describe('TriangulatedContourObject', () => {
    it('draws the line shared by two triangles and then the contour', () => {
        const mesh = [createTriangle(topLeft, topRight, bottomRight), createTriangle(topLeft, bottomRight, bottomLeft)];
        const ctx = document.createElement('canvas').getContext('2d')!;
        const moveTo = vi.spyOn(ctx, 'moveTo').mockClear();
        const lineTo = vi.spyOn(ctx, 'lineTo').mockClear();

        new TriangulatedContourObject(mesh, contour, '#ffffff').drawContent(ctx, viewport);

        const toCoordinates = (point: Vector): number[] => [viewport.getViewportXPosition(point.x), viewport.getViewportYPosition(point.y)];
        expect(moveTo.mock.calls).toEqual([toCoordinates(topLeft)]);
        expect(lineTo.mock.calls).toEqual([bottomRight, ...contour].map(toCoordinates));
    });
});
