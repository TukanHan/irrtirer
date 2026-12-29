import { Rect } from 'active-canvas';
import { TilesSet } from '../../../core/models/mosaic-project.model';
import { CAPTION_HEIGHT, FRAME_PADDING } from '../../../shared/canvas-objects/tile/frame-sizes';
import { getRowsHeight, groupTilesInRows, MeasuredTile, measureTiles, PlacedTile, placeRows } from './tile-rows';
import { splitFrame } from './treemap';

/** Area of the whole layout in cm, before it is enlarged to hold the tiles. Frames in it have the same sizes as the frame of a tile of 1 cm. */
const LAYOUT_AREA: Rect = { x: -4, y: -2.4, width: 8, height: 4.8 };

/** Space around each set in the layout area, in cm. */
const SET_MARGIN = 0.06;

/** With more sets their margins, frame paddings and captions are reduced. */
const MAX_SETS_WITH_FULL_SPACING = 12;

const BALANCING_STEPS = 40;
const SHRINK_WHEN_OTHER_SET_HAS_NO_SPACE = 0.5;

const SCALE_SEARCH_STEP = 1.2;
const SCALE_PRECISION = 0.005;

interface MeasuredSet {
    tilesSet: TilesSet;
    tiles: MeasuredTile[];
    tilesArea: number;
    maxTileWidth: number;
}

/** Place of a single set in the layout, in world units. */
export interface PlacedTilesSet {
    tilesSet: TilesSet;
    /** Border around the tiles. */
    frame: Rect;
    /** How many times the sizes of the frame are larger than for a tile of 1 cm. */
    frameScale: number;
    tiles: PlacedTile[];
}

/** Arranges the sets side by side around the world origin, keeping the real size of the tiles. Skips empty sets. */
export function layoutTilesSets(tilesSets: TilesSet[]): PlacedTilesSet[] {
    const sets = tilesSets.filter((tilesSet) => tilesSet.tiles.length > 0).map(measureSet);

    if (sets.length === 0) {
        return [];
    }

    const spacingScale = getSpacingScale(sets.length);
    const { cells, scale } = findSmallestLayout(sets, spacingScale);

    return sets.map((set, index) => placeSet(set, cells[index], spacingScale, scale));
}

/** Repeatedly takes space away from the sets that have too much of it and keeps the best split found. */
function findSmallestLayout(sets: MeasuredSet[], spacingScale: number): { cells: Rect[]; scale: number } {
    let weights = sets.map(() => 1);
    let bestCells: Rect[] = [];
    let bestScale = Infinity;

    for (let step = 0; step < BALANCING_STEPS; step++) {
        const cells = splitFrame(LAYOUT_AREA, weights);
        const scales = sets.map((set, index) => findSmallestScale(set, getTilesArea(cells[index], spacingScale)));
        const layoutScale = Math.max(...scales);

        if (layoutScale < bestScale) {
            bestCells = cells;
            bestScale = layoutScale;
        }

        weights = weights.map((weight, index) => weight * getWeightCorrection(scales[index], layoutScale));
    }

    return { cells: bestCells, scale: bestScale };
}

function getWeightCorrection(setScale: number, layoutScale: number): number {
    if (layoutScale === Infinity) {
        return setScale === Infinity ? 1 : SHRINK_WHEN_OTHER_SET_HAS_NO_SPACE;
    }

    return setScale / layoutScale;
}

/** Finds how many times the area has to be enlarged to hold all tiles of the set. */
function findSmallestScale(set: MeasuredSet, area: Rect): number {
    if (area.width <= 0 || area.height <= 0) {
        return Infinity;
    }

    let tooSmall = Math.sqrt(set.tilesArea / (area.width * area.height));
    let sufficient = tooSmall * SCALE_SEARCH_STEP;

    while (!fitsInArea(set, scaleRect(area, sufficient))) {
        tooSmall = sufficient;
        sufficient *= SCALE_SEARCH_STEP;
    }

    while (sufficient - tooSmall > sufficient * SCALE_PRECISION) {
        const middle = (tooSmall + sufficient) / 2;

        if (fitsInArea(set, scaleRect(area, middle))) {
            sufficient = middle;
        } else {
            tooSmall = middle;
        }
    }

    return sufficient;
}

function fitsInArea(set: MeasuredSet, area: Rect): boolean {
    return set.maxTileWidth <= area.width && getRowsHeight(groupTilesInRows(set.tiles, area.width)) <= area.height;
}

function placeSet({ tilesSet, tiles }: MeasuredSet, cell: Rect, spacingScale: number, scale: number): PlacedTilesSet {
    const frame = scaleRect(getFrame(cell, spacingScale), scale);
    const tilesArea = scaleRect(getTilesArea(cell, spacingScale), scale);
    const rows = groupTilesInRows(tiles, tilesArea.width);

    return { tilesSet, frame, frameScale: spacingScale * scale, tiles: placeRows(rows, tilesArea) };
}

function getFrame(cell: Rect, spacingScale: number): Rect {
    const { x, y, width, height } = shrinkRect(cell, SET_MARGIN * spacingScale);
    return { x, y, width, height: height - CAPTION_HEIGHT * spacingScale };
}

function getTilesArea(cell: Rect, spacingScale: number): Rect {
    return shrinkRect(getFrame(cell, spacingScale), FRAME_PADDING * spacingScale);
}

function getSpacingScale(setsCount: number): number {
    return Math.min(1, Math.sqrt(MAX_SETS_WITH_FULL_SPACING / setsCount));
}

function measureSet(tilesSet: TilesSet): MeasuredSet {
    const tiles = measureTiles(tilesSet.tiles);

    return {
        tilesSet,
        tiles,
        tilesArea: tiles.reduce((sum, { bounds }) => sum + bounds.width * bounds.height, 0),
        maxTileWidth: tiles.reduce((max, { bounds }) => Math.max(max, bounds.width), 0),
    };
}

function shrinkRect({ x, y, width, height }: Rect, margin: number): Rect {
    return { x: x + margin, y: y + margin, width: width - 2 * margin, height: height - 2 * margin };
}

function scaleRect({ x, y, width, height }: Rect, scale: number): Rect {
    return { x: x * scale, y: y * scale, width: width * scale, height: height * scale };
}
