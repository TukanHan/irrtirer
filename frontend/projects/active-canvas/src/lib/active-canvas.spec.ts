import { render } from '@testing-library/angular';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ActiveCanvas } from './active-canvas';

describe('ActiveCanvas', () => {
    afterEach(() => vi.restoreAllMocks());

    it('should create', async () => {
        const { fixture } = await render(ActiveCanvas);

        expect(fixture.componentInstance).toBeTruthy();
    });

    it('knows the canvas size right after rendering, before any resize is observed', async () => {
        vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 800, 600));

        const { fixture } = await render(ActiveCanvas);

        expect(fixture.componentInstance.viewport().pxSize).toEqual({ width: 800, height: 600 });
    });
});
