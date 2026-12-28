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
        tile = new TrayTileObject(vertices, '#ffffff', new Vector(10, 20));
        tile.setParent(activeCanvas);
        vi.mocked(activeCanvas.redraw).mockClear();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    function countFramesAfterTransition(): number {
        vi.advanceTimersByTime(TRANSITION_TIME);
        const ctx = document.createElement('canvas').getContext('2d')!;
        ctx.roundRect = vi.fn();
        tile.drawObject(ctx, viewport);

        return vi.mocked(ctx.roundRect).mock.calls.length;
    }

    it.each([
        { place: 'inside', worldPosition: new Vector(10, 20), expected: true },
        { place: 'outside', worldPosition: new Vector(12, 20), expected: false },
    ])('reacts to the pointer $place its area: $expected', ({ worldPosition, expected }) => {
        expect(tile.isHit(viewport.getViewportPosition(worldPosition), viewport)).toBe(expected);
    });

    it('has a frame only while the pointer is over it', () => {
        expect(countFramesAfterTransition()).toBe(0);

        tile.onHover();
        expect(countFramesAfterTransition()).toBe(1);

        tile.onLeave();
        expect(countFramesAfterTransition()).toBe(0);
    });

    it('requests a redraw when the pointer enters it, not on every move', () => {
        tile.onHover();
        tile.onHover();

        expect(activeCanvas.redraw).toHaveBeenCalledOnce();
    });
});
