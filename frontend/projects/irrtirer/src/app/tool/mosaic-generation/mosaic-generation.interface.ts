import { signal } from '@angular/core';
import { CanvasObject } from 'active-canvas';
import { SectorSchema, TileModel } from '../../core/models/mosaic-project.model';
import { TileObject } from '../../shared/canvas-objects/tile/tile-object';

export class GeneratedSectorModel {
    public sectionCount = 0;
    public generatedSectionCount = 0;

    private readonly tilesState = signal<GeneratedTileModel[]>([]);
    public readonly tiles = this.tilesState.asReadonly();

    private readonly tilesVisibility = signal<boolean>(true);
    public readonly areTilesVisible = this.tilesVisibility.asReadonly();

    constructor(
        public readonly schema: SectorSchema,
        public visualObjects: CanvasObject[] = [],
    ) {}

    public addSectionTiles(sectionTiles: GeneratedTileModel[]): void {
        sectionTiles.forEach((tile) => tile.tileObject.setVisibility(this.areTilesVisible()));
        this.generatedSectionCount++;
        this.tilesState.update((tiles) => [...tiles, ...sectionTiles]);
    }

    public findTile(tileId: string): GeneratedTileModel | null {
        return this.tiles().find(({ tile }) => tile.id === tileId) ?? null;
    }

    public setSectorMeshVisibility(isVisible: boolean): void {
        this.visualObjects.forEach((visualObject) => visualObject.setVisibility(isVisible));
    }

    public setTilesVisibility(areTilesVisible: boolean): void {
        const tiles = this.tiles();
        this.tilesVisibility.set(areTilesVisible);
        tiles.forEach((tile) => tile.tileObject.setVisibility(areTilesVisible));
    }
}

export interface GeneratedTileModel {
    tileObject: TileObject;
    tile: TileModel;
}
