import { signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CanvasObject } from 'active-canvas';
import { SectorSchema, TileModel } from '../../core/models/mosaic-project.model';
import { TileObject } from '../../shared/canvas-objects/tile-object';

export class GeneratedSectorModel {
    public schema: SectorSchema;
    public visualObjects: CanvasObject[];
    public countOfSections!: number;
    public sections: GeneratedSectionModel[] = [];

    private readonly tilesSub = new BehaviorSubject<GeneratedTileModel[]>([]);
    public readonly tiles$: Observable<GeneratedTileModel[]> = this.tilesSub.asObservable();

    private readonly tilesVisibility = signal<boolean>(true);
    public readonly areTilesVisible = this.tilesVisibility.asReadonly();

    constructor(schema: SectorSchema, visualObjects: CanvasObject[] = []) {
        this.schema = schema;
        this.visualObjects = visualObjects;
    }

    public addSection(generatedSection: GeneratedSectionModel): void {
        this.sections.push(generatedSection);
        generatedSection.tiles.forEach((tile) => tile.tileObject.setVisibility(this.areTilesVisible()));
        this.tilesSub.next(this.sections.flatMap((section) => section.tiles));
    }

    public setSectorMeshVisibility(isVisible: boolean): void {
        for (const visualObject of this.visualObjects) {
            visualObject.setVisibility(isVisible);
        }
    }

    public setTilesVisibility(areTilesVisible: boolean): void {
        this.tilesVisibility.set(areTilesVisible);
        const tiles: GeneratedTileModel[] = this.tilesSub.value;
        if (tiles.length) {
            tiles.forEach((tile) => tile.tileObject.setVisibility(areTilesVisible));
            tiles[0].tileObject.parentCanvas?.redraw();
        }
    }
}

export interface GeneratedSectionModel {
    tiles: GeneratedTileModel[];
}

export interface GeneratedTileModel {
    tileObject: TileObject;
    tile: TileModel;
}
