import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Bounds, Vector, Viewport } from 'active-canvas';
import { TilesSetFrameObject } from './tiles-set-frame-object';

const CHARACTER_WIDTH = 10;

describe('TilesSetFrameObject', () => {
    const frame = { x: 0, y: 0, width: 10, height: 5 };
    const caption = { x: 0, y: 5, width: 10, height: 1 };

    let ctx: CanvasRenderingContext2D;

    beforeEach(() => {
        ctx = document.createElement('canvas').getContext('2d')!;
        ctx.roundRect = vi.fn();
        ctx.measureText = vi.fn((text: string) => ({ width: text.length * CHARACTER_WIDTH }) as TextMetrics);
    });

    function drawWithZoom(name: string, zoom: number): string[] {
        const viewport = new Viewport(new Vector(0, 0), zoom, { width: 800, height: 600 });
        new TilesSetFrameObject(name, 150, frame, caption).drawObject(ctx, viewport);

        return vi.mocked(ctx.fillText).mock.calls.map(([text]) => text);
    }

    it('draws the frame with the set name and tiles count', () => {
        const texts = drawWithZoom('Marmur', 1);

        expect(ctx.roundRect).toHaveBeenCalledOnce();
        expect(texts).toEqual(['Marmur', '150']);
    });

    it('shortens a long name but keeps the count', () => {
        const [name, count] = drawWithZoom('Lorem ipsum '.repeat(10), 1);

        expect(name).toMatch(/^Lorem ipsum.*…$/);
        expect(count).toBe('150');
    });

    it('has bounds containing the frame and the caption', () => {
        const object = new TilesSetFrameObject('Marmur', 150, frame, caption);

        expect(object.getBounds()).toEqual(new Bounds(0, 0, 10, 6));
    });

    it('hides the caption when it is too small to read', () => {
        const texts = drawWithZoom('Marmur', 0.1);

        expect(ctx.roundRect).toHaveBeenCalledOnce();
        expect(texts).toEqual([]);
    });
});
