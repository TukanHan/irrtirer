import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Vector, Viewport } from 'active-canvas';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { VertexObject } from './vertex-object';

describe('VertexObject', () => {
    const viewport = new Viewport(new Vector(3, 3), 1, { width: 800, height: 600 });
    const position = new Vector(5, 0);

    let onClicked: () => void;
    let vertex: VertexObject;

    beforeEach(() => {
        onClicked = vi.fn();
        vertex = new VertexObject(position, '#ffffff', onClicked);
        vertex.setParent(activeCanvas);
        vi.mocked(activeCanvas.redraw).mockClear();
    });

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

        expect(onClicked).toHaveBeenCalledOnce();
    });

    it('glows while it is hovered or selected', () => {
        expect(countDrawnCircles()).toBe(1);

        vertex.onHover();
        expect(countDrawnCircles()).toBe(2);

        vertex.setSelected(true);
        vertex.onLeave();
        expect(countDrawnCircles()).toBe(2);

        vertex.setSelected(false);
        expect(countDrawnCircles()).toBe(1);
    });

    it('is redrawn once when the pointer moves over it', () => {
        vertex.onHover();
        vertex.onHover();

        expect(activeCanvas.redraw).toHaveBeenCalledOnce();
    });
});
