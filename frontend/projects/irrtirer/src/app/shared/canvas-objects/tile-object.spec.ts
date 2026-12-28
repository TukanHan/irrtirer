import { describe, expect, it } from 'vitest';
import { Bounds } from 'active-canvas';
import { TileObject } from './tile-object';

describe('TileObject', () => {
    it('has bounds containing all its vertices around its position', () => {
        const vertices = [
            { x: -1, y: 0 },
            { x: 2, y: -3 },
            { x: 0, y: 1 },
        ];

        const tile = new TileObject(vertices, '#ffffff', { x: 10, y: 20 });

        expect(tile.getBounds()).toEqual(new Bounds(9, 17, 12, 21));
    });
});
