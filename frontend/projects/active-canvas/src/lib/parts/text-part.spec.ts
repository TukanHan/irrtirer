import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TextPart } from './text-part';

const CHARACTER_WIDTH = 10;

describe('TextPart', () => {
    let ctx: CanvasRenderingContext2D;

    beforeEach(() => {
        ctx = document.createElement('canvas').getContext('2d')!;
        ctx.measureText = vi.fn((text: string) => ({ width: text.length * CHARACTER_WIDTH }) as TextMetrics);
    });

    function createText(text: string): TextPart {
        return new TextPart(text, { weight: 400, color: '--color' });
    }

    it.each([
        { description: 'keeps text that fits', text: 'Marmur', maxWidth: 60, expected: 'Marmur' },
        { description: 'cuts text that is too long', text: 'Marmur', maxWidth: 50, expected: 'Marm…' },
        { description: 'leaves no space before the ellipsis', text: 'Marmur biały', maxWidth: 80, expected: 'Marmur…' },
        { description: 'draws only the ellipsis when nothing else fits', text: 'Marmur', maxWidth: 5, expected: '…' },
    ])('$description', ({ text, maxWidth, expected }) => {
        createText(text).draw(ctx, 20, 30, 12, maxWidth);

        expect(ctx.fillText).toHaveBeenCalledExactlyOnceWith(expected, 20, 30);
    });

    it('has the width of the text after shortening', () => {
        expect(createText('Marmur').getWidth(ctx, 12)).toBe(60);
        expect(createText('Marmur').getWidth(ctx, 12, 50)).toBe(50);
    });

    it('is not drawn when it is too small to read', () => {
        createText('Marmur').draw(ctx, 20, 30, 5);

        expect(ctx.fillText).not.toHaveBeenCalled();
    });
});
