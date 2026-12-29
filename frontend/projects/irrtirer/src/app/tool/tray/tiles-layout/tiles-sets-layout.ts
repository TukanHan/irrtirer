import { Rect } from 'active-canvas';
import { TilesSet } from '../../../core/models/mosaic-project.model';
import { FRAME_PADDING_TO_CAPTION_RATIO } from '../../../shared/canvas-objects/tile/caption-proportions';
import { getRowsHeight, groupTilesInRows, MeasuredTile, measureTiles, PlacedTile, placeRows } from './tile-rows';
import { splitFrame } from './treemap';

/** Proportions of the whole layout; its final size depends on the tiles. */
const UNIT_FRAME: Rect = { x: -0.5, y: -0.3, width: 1, height: 0.6 };

const FULL_CAPTION = 0.03;

/** Spacing in the unit frame, reduced when there are more sets than `MAX_SETS_WITH_FULL_SPACING`. */
const FULL_SPACING: Spacing = { margin: 0.0075, padding: FULL_CAPTION * FRAME_PADDING_TO_CAPTION_RATIO, caption: FULL_CAPTION };
const MAX_SETS_WITH_FULL_SPACING = 12;

const BALANCING_STEPS = 40;
const SHRINK_WHEN_OTHER_SET_HAS_NO_SPACE = 0.5;

const SCALE_SEARCH_STEP = 1.2;
const SCALE_PRECISION = 0.005;

interface Spacing {
    margin: number;
    padding: number;
    caption: number;
}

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
    /** Space for the caption, directly under the frame. */
    caption: Rect;
    tiles: PlacedTile[];
}

/** Arranges the sets side by side around the world origin, keeping the real size of the tiles. Skips empty sets. */
export function layoutTilesSets(tilesSets: TilesSet[]): PlacedTilesSet[] {
    const sets = tilesSets.filter((tilesSet) => tilesSet.tiles.length > 0).map(measureSet);

    if (sets.length === 0) {
        return [];
    }

    const spacing = getSpacing(sets.length);
    const { cells, scale } = findSmallestLayout(sets, spacing);

    return sets.map((set, index) => placeSet(set, cells[index], spacing, scale));
}

/** Repeatedly takes space away from the sets that have too much of it and keeps the best split found. */
function findSmallestLayout(sets: MeasuredSet[], spacing: Spacing): { cells: Rect[]; scale: number } {
    let weights = sets.map(() => 1);
    let bestCells: Rect[] = [];
    let bestScale = Infinity;

    for (let step = 0; step < BALANCING_STEPS; step++) {
        const cells = splitFrame(UNIT_FRAME, weights);
        const scales = sets.map((set, index) => findSmallestScale(set, getTilesArea(cells[index], spacing)));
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

function placeSet({ tilesSet, tiles }: MeasuredSet, cell: Rect, spacing: Spacing, scale: number): PlacedTilesSet {
    const frame = scaleRect(getFrame(cell, spacing), scale);
    const caption: Rect = { x: frame.x, y: frame.y + frame.height, width: frame.width, height: spacing.caption * scale };
    const tilesArea = scaleRect(getTilesArea(cell, spacing), scale);
    const rows = groupTilesInRows(tiles, tilesArea.width);

    return { tilesSet, frame, caption, tiles: placeRows(rows, tilesArea) };
}

function getFrame(cell: Rect, { margin, caption }: Spacing): Rect {
    const { x, y, width, height } = shrinkRect(cell, margin);
    return { x, y, width, height: height - caption };
}

function getTilesArea(cell: Rect, spacing: Spacing): Rect {
    return shrinkRect(getFrame(cell, spacing), spacing.padding);
}

function getSpacing(setsCount: number): Spacing {
    return scaleSpacing(FULL_SPACING, Math.min(1, Math.sqrt(MAX_SETS_WITH_FULL_SPACING / setsCount)));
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

function scaleSpacing({ margin, padding, caption }: Spacing, scale: number): Spacing {
    return { margin: margin * scale, padding: padding * scale, caption: caption * scale };
}
