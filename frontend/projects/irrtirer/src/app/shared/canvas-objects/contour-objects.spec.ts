import { describe, expect, it, vi } from 'vitest';
import { Bounds, CanvasObject, Vector } from 'active-canvas';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { ClosedContourObject } from './closed-contour-object';
import { OpenedContourObject } from './opened-contour-object';
import { TriangulatedContourObject } from './triangulated-contour-object';

const vertices = [new Vector(1, -2), new Vector(5, 0), new Vector(3, 7)];

describe('Contour objects', () => {
    it.each<{ name: string; object: CanvasObject }>([
        { name: 'ClosedContourObject', object: new ClosedContourObject(vertices, '#ffffff') },
        { name: 'OpenedContourObject', object: new OpenedContourObject(vertices, null, '#ffffff') },
        { name: 'TriangulatedContourObject', object: new TriangulatedContourObject([], vertices, '#ffffff') },
    ])('$name has bounds containing all its vertices', ({ object }) => {
        expect(object.getBounds()).toEqual(new Bounds(1, -2, 5, 7));
    });

    it('OpenedContourObject updates its bounds with the vertices', () => {
        const object = new OpenedContourObject(vertices, null, '#ffffff');

        object.setVertices([...vertices, new Vector(10, 20)]);

        expect(object.getBounds()).toEqual(new Bounds(1, -2, 10, 20));
    });

    it.each<{ change: string; apply: (object: OpenedContourObject) => void }>([
        { change: 'vertices', apply: (object) => object.setVertices([]) },
        { change: 'selected vertex', apply: (object) => object.selectVertex(vertices[1]) },
        { change: 'color', apply: (object) => object.setColor('#000000') },
    ])('OpenedContourObject is redrawn when its $change changes', ({ apply }) => {
        const object = new OpenedContourObject(vertices, null, '#ffffff');
        object.setParent(activeCanvas);
        vi.mocked(activeCanvas.redraw).mockClear();

        apply(object);

        expect(activeCanvas.redraw).toHaveBeenCalled();
    });
});
