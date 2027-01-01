import { fireEvent, render, screen } from '@testing-library/angular';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Bounds, CanvasObject, CanvasRenderingContext, Vector, Viewport } from 'active-canvas';
import { activeCanvas } from '../../../../test-data/active-canvas.data';
import { ClosedContourObject } from './closed-contour-object';
import { OpenedContourObject } from './opened-contour-object';
import { TriangulatedContourObject } from './triangulated-contour-object';

const vertices = [new Vector(1, -2), new Vector(5, 0), new Vector(3, 7)];
const [first, second, third] = vertices;

const viewport = new Viewport(new Vector(0, 0), 1, { width: 800, height: 600 });

interface DrawnEdge {
    from: Vector;
    to: Vector;
    isDashed: boolean;
    /** Center of the red, null for an edge in the accent color */
    redAt: Vector | null;
}

function drawEdges(object: CanvasObject): DrawnEdge[] {
    const drawnEdges: DrawnEdge[] = [];
    let path: { from: Vector; to: Vector }[] = [];
    let position = Vector.zero;
    let isDashed = false;
    let circleCenter = Vector.zero;
    let redAt: Vector | null = null;

    const ctx = {
        beginPath: () => (path = []),
        moveTo: (x: number, y: number) => (position = new Vector(x, y)),
        lineTo: (x: number, y: number) => path.push({ from: position, to: new Vector(x, y) }),
        setLineDash: (dash: number[]) => (isDashed = dash.length > 0),
        stroke: () => drawnEdges.push(...path.map((edge) => ({ ...edge, isDashed, redAt }))),
        createLinearGradient: () => ({ addColorStop: vi.fn() }),
        fill: vi.fn(),
        save: vi.fn(),
        arc: (x: number, y: number) => (circleCenter = new Vector(x, y)),
        clip: () => (redAt = circleCenter),
        restore: () => (redAt = null),
        getTransform: () => new DOMMatrix(),
    };
    object.drawContent!(ctx as unknown as CanvasRenderingContext, viewport);

    return drawnEdges;
}

function toViewportEdge([from, to]: Vector[]): Pick<DrawnEdge, 'from' | 'to'> {
    return { from: viewport.getViewportPosition(from), to: viewport.getViewportPosition(to) };
}

function getFillOpacity(object: CanvasObject): number {
    const ctx = document.createElement('canvas').getContext('2d')!;
    let fillOpacity = 0;
    vi.spyOn(ctx, 'fill').mockImplementation(() => (fillOpacity = ctx.globalAlpha));
    object.drawContent!(ctx, viewport);

    return fillOpacity;
}

function countLines(object: CanvasObject): number {
    const ctx = document.createElement('canvas').getContext('2d')!;
    const stroke = vi.spyOn(ctx, 'stroke').mockClear();
    object.drawContent!(ctx, viewport);

    return stroke.mock.calls.length;
}

describe('Contour objects', () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it.each<{ name: string; object: CanvasObject }>([
        { name: 'ClosedContourObject', object: new ClosedContourObject(vertices, '#ffffff') },
        { name: 'OpenedContourObject', object: new OpenedContourObject(vertices, '#ffffff') },
        { name: 'TriangulatedContourObject', object: new TriangulatedContourObject([], vertices, '#ffffff') },
    ])('$name has bounds containing all its vertices', ({ object }) => {
        expect(object.getBounds()).toEqual(new Bounds(1, -2, 5, 7));
    });

    it.each([
        { place: 'inside', position: new Vector(3, 1), onClicked: vi.fn(), expected: true },
        { place: 'outside', position: new Vector(1, 6), onClicked: vi.fn(), expected: false },
        { place: 'inside without a handler of clicks', position: new Vector(3, 1), onClicked: null, expected: false },
    ])('ClosedContourObject reacts to the pointer $place: $expected', ({ position, onClicked, expected }) => {
        const object = new ClosedContourObject(vertices, '#ffffff', onClicked);

        expect(object.isHit(viewport.getViewportPosition(position), viewport)).toBe(expected);
    });

    it('ClosedContourObject is redrawn when its selection changes', () => {
        const object = new ClosedContourObject(vertices, '#ffffff');
        object.setParent(activeCanvas);
        vi.mocked(activeCanvas.redraw).mockClear();

        object.setSelected(true);

        expect(activeCanvas.redraw).toHaveBeenCalled();
    });

    it('ClosedContourObject has a stronger fill while the pointer is over it', () => {
        vi.useFakeTimers({ toFake: ['performance'] });
        const object = new ClosedContourObject(vertices, '#ffffff', vi.fn());
        const normalOpacity = getFillOpacity(object);

        object.onHover();
        vi.advanceTimersByTime(1000);
        expect(getFillOpacity(object)).toBeGreaterThan(normalOpacity);

        object.onLeave();
        vi.advanceTimersByTime(1000);
        expect(getFillOpacity(object)).toBe(normalOpacity);
    });

    it('ClosedContourObject shows the frame of the selection until it fades out', async () => {
        const object = new ClosedContourObject(vertices, '#ffffff', vi.fn());
        const { component, bindings } = object.createUi();
        const { fixture } = await render(component, { bindings });
        const frame = fixture.nativeElement as HTMLElement;

        object.setSelected(true);
        await fixture.whenStable();
        fireEvent.transitionEnd(frame);
        expect(frame.classList.contains('selected')).toBe(true);
        expect(object.isUiShown()).toBe(true);

        object.setSelected(false);
        await fixture.whenStable();
        expect(frame.classList.contains('selected')).toBe(false);
        expect(object.isUiShown()).toBe(true);

        fireEvent.transitionEnd(frame);
        expect(object.isUiShown()).toBe(false);
    });

    it('ClosedContourObject shows its name only while the pointer is over it', async () => {
        vi.useFakeTimers({ toFake: ['performance'] });
        const ctx = document.createElement('canvas').getContext('2d')!;
        const object = new ClosedContourObject(vertices, '#ffffff', vi.fn(), 'Lorem ipsum');
        object.drawContent(ctx, viewport);
        expect(object.isUiShown()).toBe(false);

        object.onHover();
        vi.advanceTimersByTime(1000);
        object.drawContent(ctx, viewport);
        const { component, bindings } = object.createUi();
        await render(component, { bindings });
        expect(object.isUiShown()).toBe(true);
        expect(screen.getByText('Lorem ipsum')).toBeTruthy();

        object.onLeave();
        vi.advanceTimersByTime(1000);
        object.drawContent(ctx, viewport);
        expect(object.isUiShown()).toBe(false);
    });

    it.each<{ name: string; object: ClosedContourObject }>([
        { name: 'ClosedContourObject', object: new ClosedContourObject(vertices, '#ffffff') },
        { name: 'TriangulatedContourObject', object: new TriangulatedContourObject([], vertices, '#ffffff') },
    ])('$name has no frame without being selected', ({ object }) => {
        object.setSelected(false);

        expect(object.isUiShown()).toBe(false);
    });

    it('ClosedContourObject has no frame of the selection in its content', () => {
        const object = new ClosedContourObject(vertices, '#ffffff');

        object.setSelected(true);

        expect(countLines(object)).toBe(1);
    });

    it('ClosedContourObject keeps its fill when selected', () => {
        const object = new ClosedContourObject(vertices, '#ffffff', vi.fn());
        const normalOpacity = getFillOpacity(object);

        object.setSelected(true);

        expect(getFillOpacity(object)).toBe(normalOpacity);
    });

    it('OpenedContourObject updates its bounds with the vertices', () => {
        const object = new OpenedContourObject(vertices, '#ffffff');

        object.setVertices([...vertices, new Vector(10, 20)]);

        expect(object.getBounds()).toEqual(new Bounds(1, -2, 10, 20));
    });

    it.each<{ change: string; apply: (object: OpenedContourObject) => void }>([
        { change: 'vertices', apply: (object) => object.setVertices([]) },
        { change: 'insertion index', apply: (object) => object.setInsertionIndex(1) },
        { change: 'point to insert', apply: (object) => object.setPointToInsert(new Vector(9, 9)) },
        { change: 'color', apply: (object) => object.setColor('#000000') },
    ])('OpenedContourObject is redrawn when its $change changes', ({ apply }) => {
        const object = new OpenedContourObject(vertices, '#ffffff');
        object.setParent(activeCanvas);
        vi.mocked(activeCanvas.redraw).mockClear();

        apply(object);

        expect(activeCanvas.redraw).toHaveBeenCalled();
    });

    it.each([
        {
            insertionIndex: 0,
            dashed: [third, first],
            solid: [
                [first, second],
                [second, third],
            ],
        },
        {
            insertionIndex: 1,
            dashed: [first, second],
            solid: [
                [second, third],
                [third, first],
            ],
        },
        {
            insertionIndex: 2,
            dashed: [second, third],
            solid: [
                [first, second],
                [third, first],
            ],
        },
        {
            insertionIndex: 3,
            dashed: [third, first],
            solid: [
                [first, second],
                [second, third],
            ],
        },
    ])('OpenedContourObject dashes only the edge split at index $insertionIndex', ({ insertionIndex, dashed, solid }) => {
        const object = new OpenedContourObject(vertices, '#ffffff');

        object.setInsertionIndex(insertionIndex);

        expect(drawEdges(object)).toEqual([
            { ...toViewportEdge(dashed), isDashed: true, redAt: null },
            ...solid.map((edge) => ({ ...toViewportEdge(edge), isDashed: false, redAt: null })),
        ]);
    });

    it.each([
        { name: 'one vertex', vertices: [first], insertionIndex: 1, neighbors: [first, first] },
        { name: 'two vertices', vertices: [first, second], insertionIndex: 2, neighbors: [second, first] },
        { name: 'the middle of many vertices', vertices, insertionIndex: 2, neighbors: [second, third] },
        { name: 'the end of many vertices', vertices, insertionIndex: 3, neighbors: [third, first] },
    ])('OpenedContourObject leads the open edge through the point to insert after $name', ({ vertices, insertionIndex, neighbors }) => {
        const point = new Vector(9, 9);
        const object = new OpenedContourObject(vertices, '#ffffff');

        object.setInsertionIndex(insertionIndex);
        object.setPointToInsert(point);

        const [previous, next] = neighbors;
        const dashedEdges = drawEdges(object).filter(({ isDashed, redAt }) => isDashed && !redAt);
        expect(dashedEdges).toHaveLength(2);
        expect(dashedEdges).toContainEqual(expect.objectContaining(toViewportEdge([previous, point])));
        expect(dashedEdges).toContainEqual(expect.objectContaining(toViewportEdge([next, point])));
    });

    it('OpenedContourObject marks the place where two edges cross in red', () => {
        const [topLeft, bottomRight, topRight, bottomLeft] = [new Vector(0, 0), new Vector(4, 4), new Vector(4, 0), new Vector(0, 4)];

        const object = new OpenedContourObject([topLeft, bottomRight, topRight, bottomLeft], '#ffffff');

        const redAt = viewport.getViewportPosition(new Vector(2, 2));
        expect(drawEdges(object).filter((edge) => edge.redAt)).toEqual([
            { ...toViewportEdge([topLeft, bottomRight]), isDashed: false, redAt },
            { ...toViewportEdge([topRight, bottomLeft]), isDashed: false, redAt },
        ]);
    });

    it('OpenedContourObject marks the crossing that the point to insert would make, as long as there is one', () => {
        const point = new Vector(3, -5);
        const object = new OpenedContourObject(vertices, '#ffffff');
        object.setInsertionIndex(3);

        object.setPointToInsert(point);
        const redAt = viewport.getViewportPosition(new Vector(3, -1));
        expect(drawEdges(object).filter((edge) => edge.redAt)).toEqual([
            { ...toViewportEdge([first, second]), isDashed: false, redAt },
            { ...toViewportEdge([third, point]), isDashed: true, redAt },
        ]);

        object.setPointToInsert(null);
        expect(drawEdges(object).some((edge) => edge.redAt)).toBe(false);
    });

    it.each([
        { name: 'two vertices', vertices: [first, second], pointToInsert: null, isFilled: false },
        { name: 'two vertices and the point to insert', vertices: [first, second], pointToInsert: third, isFilled: true },
        { name: 'three vertices', vertices, pointToInsert: null, isFilled: true },
        { name: 'the point to insert making edges cross', vertices, pointToInsert: new Vector(3, -5), isFilled: false },
    ])('OpenedContourObject with $name is filled: $isFilled', ({ vertices, pointToInsert, isFilled }) => {
        const ctx = document.createElement('canvas').getContext('2d')!;
        const fill = vi.spyOn(ctx, 'fill').mockClear();
        const object = new OpenedContourObject(vertices, '#ffffff');
        object.setInsertionIndex(vertices.length);
        object.setPointToInsert(pointToInsert);

        object.drawContent(ctx, viewport);

        expect(fill).toHaveBeenCalledTimes(isFilled ? 1 : 0);
    });

    it('OpenedContourObject has bounds containing the point to insert as long as there is one', () => {
        const object = new OpenedContourObject(vertices, '#ffffff');

        object.setPointToInsert(new Vector(9, 9));
        expect(object.getBounds()).toEqual(new Bounds(1, -2, 9, 9));

        object.setPointToInsert(null);

        expect(object.getBounds()).toEqual(new Bounds(1, -2, 5, 7));
    });

    it('OpenedContourObject draws nothing without vertices', () => {
        const object = new OpenedContourObject([], '#ffffff');

        object.setPointToInsert(first);

        expect(drawEdges(object)).toEqual([]);
    });
});
