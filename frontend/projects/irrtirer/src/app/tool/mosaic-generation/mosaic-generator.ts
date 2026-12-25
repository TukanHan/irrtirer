import { computed, inject, Service, signal } from '@angular/core';
import { ScannedActionsSubject, Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { filter, Observable, Subject } from 'rxjs';
import { IdsSnackbar } from 'irr-design-system/snackbar';
import { transformPolygon } from '../../core/helpers/polygon/trigonometry-helper';
import {
    InitMosaicGenerationRequestModel,
    SectionGenerationResult,
    SectorTriangulationMeshPartsModel,
    TileRequestModel,
    TileTransformResult,
} from '../../core/models/api/api.models';
import { MosaicProjectModel, TileModel } from '../../core/models/mosaic-project.model';
import { MosaicProjectActions } from '../../core/state/mosaic-project/mosaic-project.actions';
import { selectMosaicProject, selectSectors } from '../../core/state/mosaic-project/mosaic-project.selectors';
import { TileObject } from '../../shared/canvas-objects/tile-object';
import { MosaicGenerationHub } from './mosaic-generation-hub';
import { MosaicGenerationState } from './mosaic-generation-state';
import { GeneratedTileModel } from './mosaic-generation.interface';
import { InfoState } from './progress-info/progress-info.interface';

const PROJECT_CHANGE_ACTIONS: string[] = [MosaicProjectActions.projectCreated.type, MosaicProjectActions.projectCanceled.type];

@Service()
export class MosaicGenerator {
    private readonly store = inject(Store);

    private readonly translate = inject(TranslateService);

    private readonly snackbar = inject(IdsSnackbar);

    private readonly hub = inject(MosaicGenerationHub);

    private readonly state = inject(MosaicGenerationState);

    private readonly scannedActions = inject(ScannedActionsSubject);

    private readonly progressState = signal<InfoState | null>(null);

    public readonly progress = this.progressState.asReadonly();

    public readonly isGenerating = computed(() => {
        const type = this.progress()?.type;
        return type === 'init' || type === 'progress';
    });

    private readonly project = this.store.selectSignal(selectMosaicProject);

    private readonly generatedProject = signal<MosaicProjectModel | null>(null);

    public readonly isOutdated = computed(() => {
        const generatedProject = this.generatedProject();
        return generatedProject !== null && JSON.stringify(generatedProject) !== JSON.stringify(this.project());
    });

    private readonly tilesAddedSub = new Subject<GeneratedTileModel[]>();

    public readonly tilesAdded$: Observable<GeneratedTileModel[]> = this.tilesAddedSub.asObservable();

    private availableTiles: TileModel[] = [];

    constructor() {
        this.hub.sectionsMeshReceived$.subscribe((sectorsMeshes) => this.startTilesPlacement(sectorsMeshes));
        this.hub.sectionGenerated$.subscribe((section) => this.addSection(section));
        this.hub.generationFinished$.subscribe(() => this.endGeneration('done'));
        this.hub.generationAbortedWithError$.subscribe(() => this.fail('tool.generation.message.errorOnMosaicGeneration'));

        this.scannedActions.pipe(filter((action) => PROJECT_CHANGE_ACTIONS.includes(action.type))).subscribe(() => this.discard());
    }

    public start(): void {
        const project = this.project();
        const { config, sectors, tilesSets } = project;
        const request = this.state.buildInitMosaicRequest(config, sectors);

        this.generatedProject.set(project);
        this.availableTiles = tilesSets.flatMap((tilesSet) => tilesSet.tiles);
        this.state.initGeneratedSectorsData(sectors);
        this.progressState.set({ type: 'init' });

        this.hub
            .restartConnection()
            .then(() => this.initTriangulation(request))
            .catch(() => this.fail('tool.generation.message.errorOnServerConnection'));
    }

    public stop(): void {
        this.endGeneration('stopped');
        this.hub.stopConnection();
    }

    public loadSectorsWhenEmpty(): void {
        if (!this.isGenerating() && !this.state.hasTiles()) {
            this.resetToProjectSectors();
        }
    }

    private discard(): void {
        this.hub.stopConnection();
        this.resetToProjectSectors();
    }

    private resetToProjectSectors(): void {
        this.progressState.set(null);
        this.generatedProject.set(null);
        this.state.initGeneratedSectorsData(this.store.selectSignal(selectSectors)());
    }

    private initTriangulation(request: InitMosaicGenerationRequestModel): void {
        this.hub.initMosaicTriangulation(request).catch(() => this.fail('tool.generation.message.errorOnSectorsMeshGeneration'));
    }

    private startTilesPlacement(sectorsMeshes: SectorTriangulationMeshPartsModel[]): void {
        this.state.setSectorsMeshes(sectorsMeshes);

        const tiles: TileRequestModel[] = this.availableTiles.map((tile) => ({
            color: tile.color,
            id: tile.id,
            vertices: tile.vertices,
        }));

        this.hub.startLongRunningTask(tiles).catch(() => this.fail('tool.generation.message.errorOnStartingMosaicGeneration'));
    }

    private addSection(section: SectionGenerationResult): void {
        const tiles = section.tilesTransforms.map((tileTransform) => this.createGeneratedTile(tileTransform));

        this.state.addSectionTilesObjects(section.sectorId, tiles);
        this.progressState.set(this.state.getGenerationProgress(section.sectorId));
        this.tilesAddedSub.next(tiles);
    }

    private createGeneratedTile(tileTransform: TileTransformResult): GeneratedTileModel {
        const tile = this.availableTiles.find((availableTile) => availableTile.id === tileTransform.tileId)!;
        const vertices = transformPolygon(tile.vertices, tileTransform.position, tileTransform.angle);

        return { tileObject: new TileObject(vertices, tile.color), tile };
    }

    private endGeneration(type: 'done' | 'stopped'): void {
        this.progressState.set({ type, ...this.state.getGenerationSummary() });
    }

    private fail(messageKey: string): void {
        if (!this.isGenerating()) {
            return;
        }

        this.stop();
        this.snackbar.open(this.translate.instant(messageKey), { variant: 'danger' });
    }
}
