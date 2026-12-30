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

    function createContext(): CanvasRenderingContext2D {
        const ctx = document.createElement('canvas').getContext('2d')!;
        ctx.roundRect = vi.fn();
        ctx.measureText = vi.fn(() => ({ width: 1 }) as TextMetrics);

        return ctx;
    }

    function drawAfter(time: number, currentViewport: Viewport = viewport): { isFrameDrawn: boolean; texts: string[] } {
        vi.advanceTimersByTime(time);
        const ctx = createContext();
        tile.drawObject(ctx, currentViewport);

        return {
            isFrameDrawn: vi.mocked(ctx.roundRect).mock.calls.length > 0,
            texts: vi.mocked(ctx.fillText).mock.calls.map(([text]) => text),
        };
    }

    function drawAfterTransition(): { isFrameDrawn: boolean; texts: string[] } {
        return drawAfter(TRANSITION_TIME);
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

    it('has a frame with its shortened name only while the pointer is over it', () => {
        expect(drawAfterTransition()).toEqual({ isFrameDrawn: false, texts: [] });

        tile.onHover();
        expect(drawAfterTransition()).toEqual({ isFrameDrawn: true, texts: ['a1b2c3d4'] });

        tile.onLeave();
        expect(drawAfterTransition()).toEqual({ isFrameDrawn: false, texts: [] });
    });

    it('has a frame without its name while it is selected', () => {
        tile.setSelected(true);
        drawAfter(0, closeViewport);
        expect(drawAfter(TRANSITION_TIME, closeViewport)).toEqual({ isFrameDrawn: true, texts: [] });

        tile.setSelected(false);
        drawAfter(0, closeViewport);
        expect(drawAfter(TRANSITION_TIME, closeViewport)).toEqual({ isFrameDrawn: false, texts: [] });
    });

    it('fades out the frame of the selection when it gets too small for details and brings it back when it grows', () => {
        tile.setSelected(true);
        drawAfter(0, closeViewport);
        drawAfter(TRANSITION_TIME, closeViewport);

        drawAfter(0, distantViewport);
        expect(drawAfter(TRANSITION_TIME / 10, distantViewport).isFrameDrawn).toBe(true);
        expect(drawAfter(TRANSITION_TIME, distantViewport).isFrameDrawn).toBe(false);

        drawAfter(0, closeViewport);
        expect(drawAfter(TRANSITION_TIME, closeViewport).isFrameDrawn).toBe(true);
    });

    it.each([{ zoom: 1 }, { zoom: 3 }])('has a frame 8 px away from its rotated shape, with the same corners, at zoom $zoom', ({ zoom }) => {
        const currentViewport = new Viewport(new Vector(10, 20), zoom, { width: 800, height: 600 });
        const rotatedTile = new TileObject(tileModel, new Vector(10, 20), 45);
        const ctx = createContext();

        rotatedTile.onHover();
        vi.advanceTimersByTime(TRANSITION_TIME);
        rotatedTile.drawObject(ctx, currentViewport);

        const [x, y, width, height, cornerRadius] = vi.mocked(ctx.roundRect).mock.calls[0];
        expect(x).toBeCloseTo(currentViewport.getViewportXPosition(10 - Math.SQRT1_2) - 8);
        expect(y).toBeCloseTo(currentViewport.getViewportYPosition(20 - Math.SQRT2) - 8);
        expect(width).toBeCloseTo(currentViewport.getViewportLength(Math.SQRT2 + Math.SQRT1_2) + 16);
        expect(height).toBeCloseTo(currentViewport.getViewportLength(Math.SQRT2 + Math.SQRT1_2) + 16);
        expect(cornerRadius).toBe(6);
    });

    it('has its name in the middle under the frame', () => {
        const ctx = createContext();

        tile.onHover();
        vi.advanceTimersByTime(TRANSITION_TIME);
        tile.drawObject(ctx, viewport);

        const [[frameX, frameY, frameWidth, frameHeight], [labelX, labelY, labelWidth]] = vi.mocked(ctx.roundRect).mock.calls;
        expect(labelX + labelWidth / 2).toBeCloseTo(frameX + frameWidth / 2);
        expect(labelY).toBeCloseTo(frameY + frameHeight + 8);
    });

    it('fades out its name together with the frame when it gets too small for details', () => {
        expect(tile.isTooSmallForDetails(distantViewport)).toBe(true);
        tile.onHover();
        drawAfterTransition();

        tile.onLeave();

        expect(drawAfter(TRANSITION_TIME / 10, distantViewport)).toEqual({ isFrameDrawn: true, texts: ['a1b2c3d4'] });
        expect(drawAfter(TRANSITION_TIME, distantViewport)).toEqual({ isFrameDrawn: false, texts: [] });
    });

    it('requests a redraw when the pointer enters it, not on every move', () => {
        tile.onHover();
        tile.onHover();

        expect(activeCanvas.redraw).toHaveBeenCalledOnce();
    });
});
