import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Bounds, Vector, Viewport } from 'active-canvas';
import { activeCanvas } from '../../../../test-data/active-canvas.data';
import { VertexObject } from './vertex-object';

const TRANSITION_TIME = 1000;

describe('VertexObject', () => {
    const viewport = new Viewport(new Vector(3, 3), 1, { width: 800, height: 600 });
    const position = new Vector(5, 0);

    let isMotionReduced: boolean;
    let onClicked: (position: Vector) => void;
    let onMoved: (previousPosition: Vector, position: Vector) => void;
    let vertex: VertexObject;

    beforeEach(() => {
        isMotionReduced = false;
        vi.stubGlobal('matchMedia', () => ({ matches: isMotionReduced }));
        vi.useFakeTimers({ toFake: ['performance'] });
        onClicked = vi.fn();
        onMoved = vi.fn();
        vertex = new VertexObject(position, '#ffffff', onClicked, onMoved);
        vertex.setParent(activeCanvas);
        vi.mocked(activeCanvas.redraw).mockClear();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    function drawAfterTransition(): number {
        vi.advanceTimersByTime(TRANSITION_TIME);

        return countDrawnCircles();
    }

    function countDrawnCircles(): number {
        const ctx = document.createElement('canvas').getContext('2d')!;
        const arc = vi.spyOn(ctx, 'arc').mockClear();
        vertex.drawObject(ctx, viewport);

        return arc.mock.calls.length;
    }

    it.each([
        { distance: 8, expected: true },
        { distance: 20, expected: false },
    ])('reacts to the pointer $distance px away: $expected', ({ distance, expected }) => {
        const pointer = Vector.add(viewport.getViewportPosition(position), new Vector(distance, 0));

        expect(vertex.isHit(pointer, viewport)).toBe(expected);
    });

    it('reports a click', () => {
        vertex.onClick();

        expect(onClicked).toHaveBeenCalledExactlyOnceWith(position);
    });

    it('moves with a drag and reports its previous and new position', () => {
        const newPosition = new Vector(7, -1);

        vertex.onDrag({ x: 2, y: -1 });

        expect(onMoved).toHaveBeenCalledExactlyOnceWith(position, newPosition);
        expect(vertex.getBounds()).toEqual(new Bounds(7, -1, 7, -1));
        expect(vertex.isHit(viewport.getViewportPosition(newPosition), viewport)).toBe(true);
        expect(activeCanvas.redraw).toHaveBeenCalled();
    });

    it('glows while it is hovered or selected', () => {
        expect(countDrawnCircles()).toBe(1);

        vertex.onHover();
        expect(drawAfterTransition()).toBe(2);

        vertex.setSelected(true);
        vertex.onLeave();
        expect(drawAfterTransition()).toBe(2);

        vertex.setSelected(false);
        expect(drawAfterTransition()).toBe(1);
    });

    it('is redrawn only until its look settles', () => {
        vertex.onHover();
        vi.mocked(activeCanvas.redraw).mockClear();

        countDrawnCircles();
        expect(activeCanvas.redraw).toHaveBeenCalledOnce();

        drawAfterTransition();
        expect(activeCanvas.redraw).toHaveBeenCalledOnce();
    });

    it('is redrawn with the final look when reduced motion is preferred', () => {
        isMotionReduced = true;

        vertex.onHover();

        expect(activeCanvas.redraw).toHaveBeenCalledOnce();
        expect(countDrawnCircles()).toBe(2);
    });

    it('is redrawn once when the pointer moves over it', () => {
        vertex.onHover();
        vertex.onHover();

        expect(activeCanvas.redraw).toHaveBeenCalledOnce();
    });
});
