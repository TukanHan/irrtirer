import { afterEach, describe, expect, it } from 'vitest';
import { CanvasColor } from './canvas-color';

describe('CanvasColor', () => {
    afterEach(() => document.body.removeAttribute('style'));

    it('resolves a plain color', () => {
        expect(new CanvasColor('#ff0000').resolve()).toBe('rgb(255, 0, 0)');
    });

    it('follows later changes of a custom property', () => {
        const color = new CanvasColor('var(--color)');

        document.body.style.setProperty('--color', '#ff0000');
        const colorBefore = color.resolve();
        document.body.style.setProperty('--color', '#0000ff');
        const colorAfter = color.resolve();

        expect(colorBefore).toBe('rgb(255, 0, 0)');
        expect(colorAfter).toBe('rgb(0, 0, 255)');
    });
});
