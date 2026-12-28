import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Vector, Viewport } from 'active-canvas';
import { CanvasToolkit } from './canvas-toolkit';

describe('CanvasToolkit', () => {
    let service: CanvasToolkit;
    const initialState = {};

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [CanvasToolkit, provideMockStore({ initialState })],
        });
        service = TestBed.inject(CanvasToolkit);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it.each([
        { shape: 'wide', imageSize: { width: 100, height: 10 }, expected: { width: 110, height: 82.5 } },
        { shape: 'tall', imageSize: { width: 10, height: 60 }, expected: { width: 88, height: 66 } },
        { shape: 'tiny', imageSize: { width: 0.1, height: 0.01 }, expected: { width: 0.11, height: 0.0825 } },
    ])('calculates a zoom that shows a whole $shape image with a margin', ({ imageSize, expected }) => {
        const pxSize = { width: 800, height: 600 };

        const zoom = CanvasToolkit.calculateZoomForImage(imageSize, new Viewport(Vector.zero, 3, pxSize));

        const { cmSize } = new Viewport(Vector.zero, zoom, pxSize);
        expect(cmSize.width).toBeCloseTo(expected.width);
        expect(cmSize.height).toBeCloseTo(expected.height);
    });
});
