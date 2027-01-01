import { describe, expect, it, vi } from 'vitest';
import { CanvasColor } from '../base/canvas-color';
import { FramePart } from './frame-part';

describe('FramePart', () => {
    it('draws an outline of the given place and style', () => {
        const ctx = document.createElement('canvas').getContext('2d')!;
        ctx.roundRect = vi.fn();

        new FramePart({ thickness: 1.5, color: new CanvasColor('#ff0000') }).draw(ctx, { x: 10, y: 20, width: 30, height: 40 }, 5);

        expect(ctx.roundRect).toHaveBeenCalledExactlyOnceWith(10, 20, 30, 40, 5);
        expect(ctx.stroke).toHaveBeenCalledOnce();
        expect(ctx.lineWidth).toBe(1.5);
        expect(ctx.strokeStyle).toBe('#ff0000');
    });
});
