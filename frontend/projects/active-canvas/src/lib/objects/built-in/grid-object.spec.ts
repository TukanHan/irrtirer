import { describe, expect, it, vi } from 'vitest';
import { Viewport } from '../../viewport/viewport';
import { GridObject } from './grid-object';

describe('GridObject', () => {
    it.each([
        { place: 'at the world origin', zoom: 1, position: { x: 0, y: 0 } },
        { place: 'far away and very close', zoom: 1_000_000_000, position: { x: 10_000_000_000, y: -10_000_000_000 } },
    ])('draws a limited number of lines $place', ({ zoom, position }) => {
        const ctx = document.createElement('canvas').getContext('2d')!;
        const stroke = vi.spyOn(ctx, 'stroke').mockClear();

        new GridObject().drawContent(ctx, new Viewport(position, zoom, { width: 800, height: 600 }));

        expect(stroke.mock.calls.length).toBeLessThan(1000);
    });
});
