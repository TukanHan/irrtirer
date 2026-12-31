import { render, screen } from '@testing-library/angular';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Bounds, Vector, Viewport } from 'active-canvas';
import { activeCanvas } from '../../../../test-data/active-canvas.data';
import { TileModel } from '../../../core/models/mosaic-project.model';
import { TileObject } from './tile-object';

const TRANSITION_TIME = 1000;

describe('TileObject', () => {
    const viewport = new Viewport(new Vector(10, 20), 1, { width: 800, height: 600 });
    const closeViewport = new Viewport(new Vector(10, 20), 3, { width: 800, height: 600 });
    const distantViewport = new Viewport(new Vector(10, 20), 0.5, { width: 800, height: 600 });
    const tileModel: TileModel = {
        id: 'a1b2c3d4-e5f6',
        vertices: [new Vector(-1, -1), new Vector(1, -1), new Vector(0, 1)],
        color: '#ffffff',
    };

    let tile: TileObject;

    beforeEach(() => {
        vi.stubGlobal('matchMedia', () => ({ matches: false }));
        vi.useFakeTimers({ toFake: ['performance'] });
        tile = new TileObject(tileModel, new Vector(10, 20));
        tile.setParent(activeCanvas);
        vi.mocked(activeCanvas.redraw).mockClear();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    function drawAfter(time: number, currentViewport: Viewport = viewport): void {
        vi.advanceTimersByTime(time);
        tile.drawObject(document.createElement('canvas').getContext('2d')!, currentViewport);
    }

    function drawAfterTransition(currentViewport: Viewport = viewport): void {
        drawAfter(0, currentViewport);
        drawAfter(TRANSITION_TIME, currentViewport);
    }

    function isHighlightShown(): boolean {
        return tile.getAttachedHtml() !== null && tile.getHtmlOpacity() > 0;
    }

    it('has bounds containing all its vertices around its position', () => {
        expect(tile.getBounds()).toEqual(new Bounds(9, 19, 11, 21));
    });

    it.each([
        { place: 'inside', worldPosition: new Vector(10, 20), expected: true },
        { place: 'in an empty corner around', worldPosition: new Vector(10.9, 20.9), expected: false },
        { place: 'far from', worldPosition: new Vector(12, 20), expected: false },
    ])('reacts to the pointer $place its shape: $expected', ({ worldPosition, expected }) => {
        expect(tile.isHit(viewport.getViewportPosition(worldPosition), viewport)).toBe(expected);
    });

    it.each([
        { place: 'inside', worldPosition: new Vector(10.9, 19.1), expected: true },
        { place: 'in an empty corner around', worldPosition: new Vector(9.1, 19.1), expected: false },
    ])('when rotated, reacts to the pointer $place its shape: $expected', ({ worldPosition, expected }) => {
        const rotatedTile = new TileObject(tileModel, new Vector(10, 20), 90);

        expect(rotatedTile.isHit(viewport.getViewportPosition(worldPosition), viewport)).toBe(expected);
    });

    it('is highlighted only while the pointer is over it', () => {
        drawAfterTransition();
        expect(isHighlightShown()).toBe(false);

        tile.onHover();
        drawAfterTransition();
        expect(isHighlightShown()).toBe(true);

        tile.onLeave();
        drawAfterTransition();
        expect(isHighlightShown()).toBe(false);
    });

    it('is highlighted without the pointer while it is selected', () => {
        tile.setSelected(true);
        drawAfterTransition(closeViewport);
        expect(isHighlightShown()).toBe(true);

        tile.setSelected(false);
        drawAfterTransition(closeViewport);
        expect(isHighlightShown()).toBe(false);
    });

    it('shows its name only while the pointer is over it, also when it is selected', async () => {
        tile.setSelected(true);
        drawAfterTransition(closeViewport);
        const { component, bindings } = tile.getAttachedHtml()!;
        const { fixture } = await render(component, { bindings });
        const name = screen.getByText('a1b2c3d4');
        expect(name.style.opacity).toBe('0');

        tile.onHover();
        drawAfterTransition(closeViewport);
        await fixture.whenStable();

        expect(name.style.opacity).toBe('1');
    });

    it('fades out the frame of the selection when it gets too small for details and brings it back when it grows', () => {
        tile.setSelected(true);
        drawAfterTransition(closeViewport);

        drawAfter(0, distantViewport);
        drawAfter(TRANSITION_TIME / 10, distantViewport);
        expect(isHighlightShown()).toBe(true);
        drawAfter(TRANSITION_TIME, distantViewport);
        expect(isHighlightShown()).toBe(false);

        drawAfterTransition(closeViewport);
        expect(isHighlightShown()).toBe(true);
    });

    it.each([{ zoom: 1 }, { zoom: 3 }])('places the highlight 8 px away from its rotated shape at zoom $zoom', ({ zoom }) => {
        const currentViewport = new Viewport(new Vector(10, 20), zoom, { width: 800, height: 600 });
        const rotatedTile = new TileObject(tileModel, new Vector(10, 20), 45);

        const { x, y, width, height } = rotatedTile.getHtmlArea(currentViewport);

        expect(x).toBeCloseTo(currentViewport.getViewportXPosition(10 - Math.SQRT1_2) - 8);
        expect(y).toBeCloseTo(currentViewport.getViewportYPosition(20 - Math.SQRT2) - 8);
        expect(width).toBeCloseTo(currentViewport.getViewportLength(Math.SQRT2 + Math.SQRT1_2) + 16);
        expect(height).toBeCloseTo(currentViewport.getViewportLength(Math.SQRT2 + Math.SQRT1_2) + 16);
    });

    it('fades out the highlight also when it is too small for details', () => {
        expect(tile.isTooSmallForDetails(distantViewport)).toBe(true);
        tile.onHover();
        drawAfterTransition();

        tile.onLeave();

        drawAfter(TRANSITION_TIME / 10, distantViewport);
        expect(isHighlightShown()).toBe(true);
        drawAfter(TRANSITION_TIME, distantViewport);
        expect(isHighlightShown()).toBe(false);
    });

    it('requests a redraw when the pointer enters it, not on every move', () => {
        tile.onHover();
        expect(activeCanvas.redraw).toHaveBeenCalled();
        vi.mocked(activeCanvas.redraw).mockClear();

        tile.onHover();

        expect(activeCanvas.redraw).not.toHaveBeenCalled();
    });
});
