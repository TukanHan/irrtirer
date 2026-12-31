import { describe, expect, it, vi } from 'vitest';
import { Bounds, CanvasObject, CanvasRenderingContext, Vector, Viewport } from 'active-canvas';
import { activeCanvas } from '../../../../test-data/active-canvas.data';
import { ClosedContourObject } from './closed-contour-object';
import { OpenedContourObject } from './opened-contour-object';
import { TriangulatedContourObject } from './triangulated-contour-object';

const vertices = [new Vector(1, -2), new Vector(5, 0), new Vector(3, 7)];
const [first, second, third] = vertices;

const viewport = new Viewport(new Vector(0, 0), 1, { width: 800, height: 600 });

interface DrawnLine {
    points: Vector[];
    isDashed: boolean;
}

function drawLines(object: CanvasObject): DrawnLine[] {
    const lines: DrawnLine[] = [];
    let points: Vector[] = [];
    let isDashed = false;

    const ctx = {
        beginPath: () => (points = []),
        moveTo: (x: number, y: number) => points.push(new Vector(x, y)),
        lineTo: (x: number, y: number) => points.push(new Vector(x, y)),
        setLineDash: (dash: number[]) => (isDashed = dash.length > 0),
        stroke: () => lines.push({ points, isDashed }),
    };
    object.drawObject(ctx as unknown as CanvasRenderingContext, viewport);

    return lines;
}

function toViewport(points: Vector[]): Vector[] {
    return points.map((point) => viewport.getViewportPosition(point));
}

describe('Contour objects', () => {
    it.each<{ name: string; object: CanvasObject }>([
        { name: 'ClosedContourObject', object: new ClosedContourObject(vertices, '#ffffff') },
        { name: 'OpenedContourObject', object: new OpenedContourObject(vertices, '#ffffff') },
        { name: 'TriangulatedContourObject', object: new TriangulatedContourObject([], vertices, '#ffffff') },
    ])('$name has bounds containing all its vertices', ({ object }) => {
        expect(object.getBounds()).toEqual(new Bounds(1, -2, 5, 7));
    });

    it('OpenedContourObject updates its bounds with the vertices', () => {
        const object = new OpenedContourObject(vertices, '#ffffff');

        object.setVertices([...vertices, new Vector(10, 20)]);

        expect(object.getBounds()).toEqual(new Bounds(1, -2, 10, 20));
    });

    it.each<{ change: string; apply: (object: OpenedContourObject) => void }>([
        { change: 'vertices', apply: (object) => object.setVertices([]) },
        { change: 'insertion index', apply: (object) => object.setInsertionIndex(1) },
        { change: 'color', apply: (object) => object.setColor('#000000') },
    ])('OpenedContourObject is redrawn when its $change changes', ({ apply }) => {
        const object = new OpenedContourObject(vertices, '#ffffff');
        object.setParent(activeCanvas);
        vi.mocked(activeCanvas.redraw).mockClear();

        apply(object);

        expect(activeCanvas.redraw).toHaveBeenCalled();
    });

    it.each([
        { insertionIndex: 0, dashed: [third, first], solid: [first, second, third] },
        { insertionIndex: 1, dashed: [first, second], solid: [second, third, first] },
        { insertionIndex: 2, dashed: [second, third], solid: [third, first, second] },
        { insertionIndex: 3, dashed: [third, first], solid: [first, second, third] },
    ])('OpenedContourObject dashes only the edge split at index $insertionIndex', ({ insertionIndex, dashed, solid }) => {
        const object = new OpenedContourObject(vertices, '#ffffff');

        object.setInsertionIndex(insertionIndex);

        expect(drawLines(object)).toEqual([
            { points: toViewport(solid), isDashed: false },
            { points: toViewport(dashed), isDashed: true },
        ]);
    });

    it.each([{ vertices: [] }, { vertices: [first] }])('OpenedContourObject draws no edges of $vertices.length vertices', ({ vertices }) => {
        expect(drawLines(new OpenedContourObject(vertices, '#ffffff'))).toEqual([]);
    });
});
