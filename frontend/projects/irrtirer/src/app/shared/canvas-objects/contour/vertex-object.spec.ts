import { render } from '@testing-library/angular';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Bounds, Vector, Viewport } from 'active-canvas';
import { activeCanvas } from '../../../../test-data/active-canvas.data';
import { VertexObject } from './vertex-object';

describe('VertexObject', () => {
    const viewport = new Viewport(new Vector(3, 3), 1, { width: 800, height: 600 });
    const position = new Vector(5, 0);

    let onClicked: (position: Vector) => void;
    let onMoved: (previousPosition: Vector, position: Vector) => void;
    let vertex: VertexObject;

    beforeEach(() => {
        onClicked = vi.fn();
        onMoved = vi.fn();
        vertex = new VertexObject(position, onClicked, onMoved);
        vertex.setParent(activeCanvas);
        vi.mocked(activeCanvas.redraw).mockClear();
    });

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

    it('places its HTML exactly in its position', () => {
        const { x, y } = viewport.getViewportPosition(position);

        expect(vertex.getHtmlArea(viewport)).toEqual({ x, y, width: 0, height: 0 });
    });

    it.each<{ state: string; enter: () => void; leave: () => void }>([
        { state: 'hovered', enter: () => vertex.onHover(), leave: () => vertex.onLeave() },
        { state: 'pressed', enter: () => vertex.onPress(), leave: () => vertex.onRelease() },
        { state: 'selected', enter: () => vertex.setSelected(true), leave: () => vertex.setSelected(false) },
    ])('looks $state only as long as it is', async ({ state, enter, leave }) => {
        const { component, bindings } = vertex.createHtml();
        const { fixture } = await render(component, { bindings });
        const { classList } = fixture.nativeElement as HTMLElement;
        expect(classList.contains(state)).toBe(false);

        enter();
        await fixture.whenStable();
        expect(classList.contains(state)).toBe(true);

        leave();
        await fixture.whenStable();
        expect(classList.contains(state)).toBe(false);
    });
});
