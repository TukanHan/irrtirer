import { afterEach, describe, expect, it, vi } from 'vitest';
import { FramePart } from './frame-part';

describe('FramePart', () => {
    afterEach(() => document.body.removeAttribute('style'));

    it('draws an outline of the given place and style', () => {
        document.body.style.setProperty('--color', '#ff0000');
        const ctx = document.createElement('canvas').getContext('2d')!;
        ctx.roundRect = vi.fn();

        new FramePart({ thickness: 1.5, color: '--color' }).draw(ctx, { x: 10, y: 20, width: 30, height: 40 }, 5);

        expect(ctx.roundRect).toHaveBeenCalledExactlyOnceWith(10, 20, 30, 40, 5);
        expect(ctx.stroke).toHaveBeenCalledOnce();
        expect(ctx.lineWidth).toBe(1.5);
        expect(ctx.strokeStyle).toBe('#ff0000');
    });
});
