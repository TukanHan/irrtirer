import { describe, expect, it } from 'vitest';
import { Rect } from '../../../core/models/math/rect.interface';
import { Vector } from '../../../core/models/math/vector.model';
import { TilesSet } from '../../../core/models/mosaic-project.model';
import { layoutTilesSets, PlacedTilesSet } from './tiles-sets-layout';

const PRECISION = 1e-6;

function createSet(name: string, tilesCount: number, tileSize: number): TilesSet {
    const vertices = [new Vector(0, 0), new Vector(tileSize, 0), new Vector(tileSize, tileSize), new Vector(0, tileSize)];
    const tiles = Array.from({ length: tilesCount }, (_, index) => ({ id: `${name}-${index}`, color: '#ffffff', vertices }));

    return { id: name, name, source: 'imported', tiles };
}

function createSets(count: number): TilesSet[] {
    return Array.from({ length: count }, (_, index) => createSet(`${index}`, 1 + ((index * 7) % 40), 1 + (index % 6)));
}

function getOccupiedSpace({ frame, caption }: PlacedTilesSet): Rect {
    return { ...frame, height: frame.height + caption.height };
}

function areOverlapping(a: Rect, b: Rect): boolean {
    const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
    const overlapY = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
    return overlapX > PRECISION && overlapY > PRECISION;
}

function areTilesInsideFrame({ frame, tiles }: PlacedTilesSet): boolean {
    return tiles
        .flatMap(({ tile, position }) => tile.vertices.map((vertex) => vertex.add(position)))
        .every(({ x, y }) => x > frame.x && x < frame.x + frame.width && y > frame.y && y < frame.y + frame.height);
}

describe('layoutTilesSets', () => {
    it.each([
        { name: 'a single set', sets: [createSet('a', 50, 3)] },
        { name: 'a single tile', sets: [createSet('a', 1, 3)] },
        { name: 'sets of similar size', sets: [createSet('a', 50, 3), createSet('b', 60, 3), createSet('c', 40, 4)] },
        { name: 'extreme sizes', sets: [createSet('dust', 1500, 0.5), createSet('slabs', 6, 40), createSet('one', 1, 0.1)] },
        { name: 'many sets', sets: createSets(60) },
    ])('keeps sets apart and tiles inside their frames for $name', ({ sets }) => {
        const placedSets = layoutTilesSets(sets);

        const spaces = placedSets.map(getOccupiedSpace);
        const overlapping = spaces.filter((a, index) => spaces.slice(index + 1).some((b) => areOverlapping(a, b)));
        expect(placedSets.map(({ tilesSet }) => tilesSet)).toEqual(sets);
        expect(placedSets.map(({ tiles }) => tiles.length)).toEqual(sets.map(({ tiles }) => tiles.length));
        expect(overlapping).toEqual([]);
        expect(placedSets.every(areTilesInsideFrame)).toBe(true);
    });

    it('gives more space to the set with larger tiles', () => {
        const [small, large] = layoutTilesSets([createSet('small', 50, 2), createSet('large', 50, 6)]);

        expect(large.frame.width * large.frame.height).toBeGreaterThan(small.frame.width * small.frame.height);
    });

    it('skips empty sets', () => {
        const filled = createSet('filled', 5, 2);

        expect(layoutTilesSets([createSet('empty', 0, 1), filled]).map(({ tilesSet }) => tilesSet)).toEqual([filled]);
        expect(layoutTilesSets([])).toEqual([]);
    });
});
