import { Service } from '@angular/core';
import Color from 'color';
import { BehaviorSubject, ReplaySubject, Subject } from 'rxjs';
import { Vector } from 'active-canvas';
import { randomFloat } from '../../core/helpers/random-helper';
import { SectorSchema } from '../../core/models/mosaic-project.model';
import { EditedSectorContour, EditedSectorWithTriangulationMesh, MovedVertex, SectorListChangeEvent } from './sectors-contours.interfaces';

@Service({ autoProvided: false })
export class SectorsEventBus {
    private readonly sectorForContourEditionChanged = new BehaviorSubject<EditedSectorContour | null>(null);

    public readonly sectorForContourEdition$ = this.sectorForContourEditionChanged.asObservable();

    private readonly sectorListChanged = new BehaviorSubject<SectorListChangeEvent | null>(null);

    /** Empty while the list is not shown. */
    public readonly sectorListChange$ = this.sectorListChanged.asObservable();

    private readonly sectorSelectedOnList = new Subject<SectorSchema>();

    public readonly sectorSelectedOnList$ = this.sectorSelectedOnList.asObservable();

    private readonly sectorClickedSub = new Subject<SectorSchema>();

    public readonly sectorClicked$ = this.sectorClickedSub.asObservable();

    private readonly sectorForPropertyEditionChanged = new BehaviorSubject<EditedSectorWithTriangulationMesh | null>(null);

    public readonly sectorForPropertyEdition$ = this.sectorForPropertyEditionChanged.asObservable();

    private readonly sectorOpened = new ReplaySubject<SectorSchema>(1);

    public readonly sectorOpened$ = this.sectorOpened.asObservable();

    private readonly canvasClickedSub = new Subject<Vector>();

    public readonly canvasClicked$ = this.canvasClickedSub.asObservable();

    private readonly vertexClickedSub = new Subject<Vector>();

    public readonly vertexClicked$ = this.vertexClickedSub.asObservable();

    private readonly vertexMovedSub = new Subject<MovedVertex>();

    public readonly vertexMoved$ = this.vertexMovedSub.asObservable();

    public emitEditedSectorContour(sectorContour: EditedSectorContour | null): void {
        this.sectorForContourEditionChanged.next(sectorContour);
    }

    public emitEditedSectorProperty(sector: EditedSectorWithTriangulationMesh | null): void {
        this.sectorForPropertyEditionChanged.next(sector);
    }

    public emitSectorListChanged(sectorListChangeEvent: SectorListChangeEvent | null): void {
        this.sectorListChanged.next(sectorListChangeEvent);
    }

    public emitSectorSelectedOnList(sector: SectorSchema): void {
        this.sectorSelectedOnList.next(sector);
    }

    public emitSectorClicked(sector: SectorSchema): void {
        this.sectorClickedSub.next(sector);
    }

    public emitSectorOpened(sector: SectorSchema): void {
        this.sectorOpened.next(sector);
    }

    public emitCanvasClicked(point: Vector): void {
        this.canvasClickedSub.next(point);
    }

    public emitVertexClicked(vertex: Vector): void {
        this.vertexClickedSub.next(vertex);
    }

    public emitVertexMoved(movedVertex: MovedVertex): void {
        this.vertexMovedSub.next(movedVertex);
    }

    public static createNewSector(): SectorSchema {
        return {
            id: crypto.randomUUID(),
            name: '',
            color: Color({ h: randomFloat(0, 360), s: 75, v: 95 }).hex(),
            vertices: [],
            properties: {
                sectionMaxArea: 5,
                sectionMinAngle: 35,
                maxTileRadius: 4,
                minTileRadius: 0,
                tilesMargin: 0.1,
                evaluationParams: {
                    singleSectionPopulation: 2,
                    overlappingAreaOutsideSector: -2,
                    additionalPopulationOfNeighboringSectors: 4,
                    overlappingNotPopulatedSections: -1,
                    tileColorMismatch: -2,
                },
                populationParams: {
                    initialPopulationSize: 100,
                    countOfTriesToInsertTile: 30,
                    countOfTrianglePositionDraws: 30,
                    countOfColorMatchingAttempts: 40,
                    iterationsCount: 100,
                    populationSize: 10,
                },
            },
        };
    }
}
