import { describe, expect, it } from 'vitest';
import { Bounds } from 'active-canvas';
import { ImageObject } from './image-object';

describe('ImageObject', () => {
    it('has bounds of its size, centered at its position', () => {
        const image = new ImageObject(new Image(), { x: 10, y: 20 }, { width: 6, height: 4 });

        expect(image.getBounds()).toEqual(new Bounds(7, 18, 13, 22));
    });
});
