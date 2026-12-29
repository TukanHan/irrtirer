import { afterEach, describe, expect, it, vi } from 'vitest';
import { LabelPart } from './label-part';

describe('LabelPart', () => {
    afterEach(() => document.body.removeAttribute('style'));

    it('draws its text in the middle of a background of the given style', () => {
        document.body.style.setProperty('--background', '#ff0000');
        document.body.style.setProperty('--border', '#00ff00');
        const ctx = document.createElement('canvas').getContext('2d')!;
        ctx.roundRect = vi.fn();
        ctx.measureText = vi.fn(() => ({ width: 40 }) as TextMetrics);
        const fillStyles: unknown[] = [];
        vi.mocked(ctx.fill).mockImplementation(() => fillStyles.push(ctx.fillStyle));
        const style = { textColor: '--text', backgroundColor: '--background', borderColor: '--border', shadowColor: '--shadow', cornerRadius: 6 };

        new LabelPart('Marmur', style).draw(ctx, 100, 50);

        expect(ctx.roundRect).toHaveBeenCalledExactlyOnceWith(72, 50, 56, 24, 6);
        expect(fillStyles).toEqual(['#ff0000', '#ff0000']);
        expect(ctx.strokeStyle).toBe('#00ff00');
        expect(ctx.fillText).toHaveBeenCalledExactlyOnceWith('Marmur', 80, 62);
    });

    it('casts shadows only from the background, enlarged like the rest of the image', () => {
        document.body.style.setProperty('--shadow', '#0000ff');
        const ctx = document.createElement('canvas').getContext('2d')!;
        ctx.roundRect = vi.fn();
        ctx.scale(2, 2);
        const shadows: unknown[] = [];
        vi.mocked(ctx.fill).mockImplementation(() => shadows.push([ctx.shadowColor, ctx.shadowOffsetY, ctx.shadowBlur]));
        const colorsAfterBackground: string[] = [];
        vi.mocked(ctx.stroke).mockImplementation(() => colorsAfterBackground.push(ctx.shadowColor));
        vi.mocked(ctx.fillText).mockImplementation(() => colorsAfterBackground.push(ctx.shadowColor));
        const style = { textColor: '--text', backgroundColor: '--background', borderColor: '--border', shadowColor: '--shadow', cornerRadius: 6 };

        new LabelPart('Marmur', style).draw(ctx, 100, 50);

        expect(shadows).toEqual([
            ['#0000ff', 24, 48],
            ['#0000ff', 2, 4],
        ]);
        expect(colorsAfterBackground).not.toContain('#0000ff');
        expect(colorsAfterBackground).toHaveLength(2);
    });
});
