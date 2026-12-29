import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Vector, Viewport } from 'active-canvas';
import { activeCanvas } from '../../../../test-data/active-canvas.data';
import { TrayTileObject } from './tray-tile-object';

const TRANSITION_TIME = 1000;

describe('TrayTileObject', () => {
    const viewport = new Viewport(new Vector(10, 20), 1, { width: 800, height: 600 });
    const vertices = [new Vector(-1, -1), new Vector(1, -1), new Vector(0, 1)];

    let tile: TrayTileObject;

    beforeEach(() => {
        vi.stubGlobal('matchMedia', () => ({ matches: false }));
        vi.useFakeTimers({ toFake: ['performance'] });
        tile = new TrayTileObject('a1b2c3d4', vertices, '#ffffff', new Vector(10, 20));
        tile.setParent(activeCanvas);
        vi.mocked(activeCanvas.redraw).mockClear();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    function drawAfter(time: number, currentViewport: Viewport = viewport): { framesCount: number; texts: string[] } {
        vi.advanceTimersByTime(time);
        const ctx = document.createElement('canvas').getContext('2d')!;
        ctx.roundRect = vi.fn();
        ctx.measureText = vi.fn(() => ({ width: 1 }) as TextMetrics);
        tile.drawObject(ctx, currentViewport);

        return {
            framesCount: vi.mocked(ctx.roundRect).mock.calls.length,
            texts: vi.mocked(ctx.fillText).mock.calls.map(([text]) => text),
        };
    }

    function drawAfterTransition(): { framesCount: number; texts: string[] } {
        return drawAfter(TRANSITION_TIME);
    }

    it.each([
        { place: 'inside', worldPosition: new Vector(10, 20), expected: true },
        { place: 'in an empty corner around', worldPosition: new Vector(10.9, 20.9), expected: false },
        { place: 'far from', worldPosition: new Vector(12, 20), expected: false },
    ])('reacts to the pointer $place its shape: $expected', ({ worldPosition, expected }) => {
        expect(tile.isHit(viewport.getViewportPosition(worldPosition), viewport)).toBe(expected);
    });

    it('has a frame with its name only while the pointer is over it', () => {
        expect(drawAfterTransition()).toEqual({ framesCount: 0, texts: [] });

        tile.onHover();
        expect(drawAfterTransition()).toEqual({ framesCount: 1, texts: ['a1b2c3d4'] });

        tile.onLeave();
        expect(drawAfterTransition()).toEqual({ framesCount: 0, texts: [] });
    });

    it('fades out its name together with the frame when it gets too small to react', () => {
        const distantViewport = new Viewport(new Vector(10, 20), 0.5, { width: 800, height: 600 });
        expect(tile.isTooSmallToReact(distantViewport)).toBe(true);
        tile.onHover();
        drawAfterTransition();

        tile.onLeave();

        expect(drawAfter(TRANSITION_TIME / 10, distantViewport)).toEqual({ framesCount: 1, texts: ['a1b2c3d4'] });
        expect(drawAfter(TRANSITION_TIME, distantViewport)).toEqual({ framesCount: 0, texts: [] });
    });

    it('requests a redraw when the pointer enters it, not on every move', () => {
        tile.onHover();
        tile.onHover();

        expect(activeCanvas.redraw).toHaveBeenCalledOnce();
    });
});
