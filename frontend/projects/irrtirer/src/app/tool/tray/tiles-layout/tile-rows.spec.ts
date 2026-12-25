import { describe, expect, it } from 'vitest';
import { Rect } from '../../../core/models/math/rect.interface';
import { Vector } from '../../../core/models/math/vector.model';
import { TileModel } from '../../../core/models/mosaic-project.model';
import { getRowsHeight, groupTilesInRows, measureTiles, PlacedTile, placeRows } from './tile-rows';

const PRECISION = 1e-9;

function createTile(id: string, width: number, height: number = width): TileModel {
    const left = -width * 0.3;
    const top = -height * 0.4;

    return {
        id,
        color: '#ffffff',
        vertices: [new Vector(left, top), new Vector(left + width, top), new Vector(left + width, top + height), new Vector(left, top + height)],
    };
}

function createTiles(count: number, size: number): TileModel[] {
    return Array.from({ length: count }, (_, index) => createTile(`${size}-${index}`, size));
}

function getPlacedBounds({ tile, position }: PlacedTile): Rect {
    const [topLeft, , bottomRight] = tile.vertices.map((vertex) => vertex.add(position));
    return { x: topLeft.x, y: topLeft.y, width: bottomRight.x - topLeft.x, height: bottomRight.y - topLeft.y };
}

function areOverlapping(a: Rect, b: Rect): boolean {
    const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
    const overlapY = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
    return overlapX > PRECISION && overlapY > PRECISION;
}

function isInside(inner: Rect, outer: Rect): boolean {
    return (
        inner.x >= outer.x - PRECISION &&
        inner.y >= outer.y - PRECISION &&
        inner.x + inner.width <= outer.x + outer.width + PRECISION &&
        inner.y + inner.height <= outer.y + outer.height + PRECISION
    );
}

function getRowIds(tiles: TileModel[], width: number): string[][] {
    return groupTilesInRows(measureTiles(tiles), width).map((row) => row.tiles.map(({ tile }) => tile.id));
}

describe('tile rows', () => {
    describe('groupTilesInRows', () => {
        it('returns no rows when there are no tiles', () => {
            expect(getRowIds([], 100)).toEqual([]);
        });

        it('orders tiles from the highest', () => {
            const tiles = [createTile('low', 10, 6), createTile('high', 10, 10), createTile('middle', 10, 8)];

            expect(getRowIds(tiles, 100)).toEqual([['high', 'middle', 'low']]);
        });

        it('starts a new row when the next tile does not fit', () => {
            expect(getRowIds(createTiles(5, 10), 25)).toEqual([['10-0', '10-1'], ['10-2', '10-3'], ['10-4']]);
        });

        it('starts a new row when the next tile is much lower than the row', () => {
            const tiles = [...createTiles(2, 20), ...createTiles(3, 4)];

            expect(getRowIds(tiles, 200)).toEqual([
                ['20-0', '20-1'],
                ['4-0', '4-1', '4-2'],
            ]);
        });
    });

    describe('placeRows', () => {
        const mixedSizes = Array.from({ length: 80 }, (_, index) => createTile(`${index}`, 1 + (index % 13), 1 + (index % 17)));

        it.each([
            { name: 'equal sizes', tiles: createTiles(50, 4) },
            { name: 'mixed sizes', tiles: mixedSizes },
            { name: 'a few large and many small', tiles: [...createTiles(5, 30), ...createTiles(100, 2)] },
            { name: 'a single tile', tiles: createTiles(1, 10) },
        ])('keeps tiles apart and inside the frame for $name', ({ tiles }) => {
            const rows = groupTilesInRows(measureTiles(tiles), 60);
            const frame: Rect = { x: -30, y: 15, width: 60, height: getRowsHeight(rows) };

            const placed = placeRows(rows, frame).map(getPlacedBounds);

            const overlapping = placed.filter((a, index) => placed.slice(index + 1).some((b) => areOverlapping(a, b)));
            expect(placed).toHaveLength(tiles.length);
            expect(overlapping).toEqual([]);
            expect(placed.every((bounds) => isInside(bounds, frame))).toBe(true);
        });

        it('stretches a full row over the whole width and keeps the last one compact', () => {
            const rows = groupTilesInRows(measureTiles(createTiles(5, 10)), 30);
            const frame: Rect = { x: 0, y: 0, width: 30, height: getRowsHeight(rows) };

            const placed = placeRows(rows, frame).map(getPlacedBounds);

            expect(placed[0].x).toBeCloseTo(2.5);
            expect(placed[1].x).toBeCloseTo(17.5);
            expect(placed[4].x).toBeCloseTo(0.9);
        });

        it('spreads rows evenly over a higher frame', () => {
            const rows = groupTilesInRows(measureTiles(createTiles(2, 10)), 15);

            const placed = placeRows(rows, { x: 0, y: 0, width: 15, height: 40 }).map(getPlacedBounds);

            expect(placed[0].y).toBeCloseTo(5);
            expect(placed[1].y).toBeCloseTo(25);
        });
    });
});
