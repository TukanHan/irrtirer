import { Bounds, Rect, Vector } from 'active-canvas';
import { TileModel } from '../../../core/models/mosaic-project.model';

/** Space between tiles with a side of 1 cm, in cm. */
const TILE_GAP = 0.4;

const MIN_HEIGHT_RATIO_IN_ROW = 0.5;

/** Tile with the size it takes up in the layout. */
export interface MeasuredTile {
    tile: TileModel;
    /** The smallest rectangle containing the tile, in its local coordinates. */
    area: Rect;
}

/** Tiles of similar height placed side by side. */
export interface TileRow {
    tiles: MeasuredTile[];
    /** Sum of the tile widths, without gaps. */
    tilesWidth: number;
    /** Height of the highest tile, without gaps. */
    height: number;
    /** A full row is stretched to the frame width, any other stays compact. */
    isFull: boolean;
}

/** Result of the layout: a tile and its place on the canvas. */
export interface PlacedTile {
    tile: TileModel;
    /** World position of the local origin of the tile; add it to the vertices to draw the tile. */
    position: Vector;
}

export function measureTiles(tiles: TileModel[]): MeasuredTile[] {
    return tiles.map((tile) => ({ tile, area: Bounds.ofPoints(tile.vertices).toRect() })).sort((a, b) => b.area.height - a.area.height);
}

/** Expects tiles sorted from the highest, as returned by `measureTiles`. */
export function groupTilesInRows(tiles: MeasuredTile[], width: number): TileRow[] {
    const rows: TileRow[] = [];
    let row: TileRow | undefined;

    for (const tile of tiles) {
        const { width: tileWidth, height: tileHeight } = tile.area;

        if (row) {
            row.isFull = withGap(row.tilesWidth + tileWidth) > width;
            const hasSimilarHeight = tileHeight >= row.height * MIN_HEIGHT_RATIO_IN_ROW;

            if (!row.isFull && hasSimilarHeight) {
                row.tiles.push(tile);
                row.tilesWidth += tileWidth;
                continue;
            }
        }

        row = { tiles: [tile], tilesWidth: tileWidth, height: tileHeight, isFull: false };
        rows.push(row);
    }

    return rows;
}

export function getRowsHeight(rows: TileRow[]): number {
    return withGap(sumHeights(rows));
}

/** Expects a frame as wide as the rows were grouped for and at least as high as `getRowsHeight`. */
export function placeRows(rows: TileRow[], frame: Rect): PlacedTile[] {
    const rowGap = (frame.height - sumHeights(rows)) / rows.length;
    let y = frame.y + rowGap / 2;

    return rows.flatMap((row) => {
        const placedTiles = placeRow(row, { x: frame.x, y, width: frame.width, height: row.height });
        y += row.height + rowGap;
        return placedTiles;
    });
}

function placeRow(row: TileRow, frame: Rect): PlacedTile[] {
    const occupiedWidth = row.isFull ? frame.width : Math.min(withGap(row.tilesWidth), frame.width);
    const tileGap = (occupiedWidth - row.tilesWidth) / row.tiles.length;
    const centerY = frame.y + frame.height / 2;
    let x = frame.x + tileGap / 2;

    return row.tiles.map(({ tile, area }) => {
        const position = new Vector(x - area.x, centerY - area.y - area.height / 2);
        x += area.width + tileGap;
        return { tile, position };
    });
}

function withGap(size: number): number {
    return size + TILE_GAP * size;
}

function sumHeights(rows: TileRow[]): number {
    return rows.reduce((sum, row) => sum + row.height, 0);
}
