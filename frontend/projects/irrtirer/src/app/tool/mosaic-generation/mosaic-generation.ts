import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { BehaviorSubject } from 'rxjs';
import { IActiveCanvas, CanvasObject } from 'active-canvas';
import { IdsFramedButton } from 'irr-design-system/action';
import { IdsDialog } from 'irr-design-system/dialog';
import { IdsSnackbar } from 'irr-design-system/snackbar';
import { transformPolygon } from '../../core/helpers/polygon/trigonometry-helper';
import { SectorTriangulationMeshModel, SectorTriangulationMeshPartsModel, TileRequestModel } from '../../core/models/api/api.models';
import { Vector } from '../../core/models/math/vector.model';
import { SectorSchema, TileModel } from '../../core/models/mosaic-project.model';
import { selectMosaicConfig, selectSectors, selectTilesSets } from '../../core/state/mosaic-project/mosaic-project.selectors';
import { ClosedContourObject } from '../../shared/canvas-objects/closed-contour-object';
import { ImageObject } from '../../shared/canvas-objects/image-object';
import { TileObject } from '../../shared/canvas-objects/tile-object';
import { TriangulatedContourObject } from '../../shared/canvas-objects/triangulated-contour-object';
import { Dialog } from '../../shared/dialog/dialog';
import { DialogData } from '../../shared/dialog/dialog-data.interface';
import { PanelHeader } from '../../shared/panel-header/panel-header';
import { CanvasAction } from '../canvas-actions/canvas-action.interface';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView, ToolViewInitSetting } from '../tool-view.interface';
import { MosaicGenerationHub } from './mosaic-generation-hub';
import { MosaicGenerationState } from './mosaic-generation-state';
import { GeneratedTileModel } from './mosaic-generation.interface';
import { MosaicHierarchy } from './mosaic-hierarchy/mosaic-hierarchy';
import { ProgressInfo } from './progress-info/progress-info';
import { InfoState } from './progress-info/progress-info.interface';

@Component({
    selector: 'app-mosaic-generation',
    imports: [IdsFramedButton, MosaicHierarchy, PanelHeader, ProgressInfo, TranslatePipe],
    providers: [MosaicGenerationState],
    template: `
        <app-panel-header [title]="'tool.nav.generation' | translate" [description]="'tool.generation.description' | translate" />

        @if (isGenerating()) {
            <ids-framed-button (clicked)="stopGeneration()">{{ 'tool.generation.stop' | translate }}</ids-framed-button>
        } @else {
            <ids-framed-button variant="accent" [disabled]="!isCanvasReady()" (clicked)="requestGeneration()">
                {{ (progressState() ? 'tool.generation.generateAgain' : 'tool.generation.generate') | translate }}
            </ids-framed-button>
        }

        @let progress = progressState();
        @if (progress) {
            <app-progress-info [infoState]="progress" />
        }

        <app-mosaic-hierarchy />
    `,
    host: { class: 'flex flex-col gap-5' },
})
export class MosaicGeneration implements OnInit, ToolView {
    private readonly canvasToolkit = inject(CanvasToolkit);

    protected readonly isImageVisible = signal<boolean>(false);

    protected readonly isMeshVisible = signal<boolean>(true);

    private readonly showMesh$ = new BehaviorSubject<boolean>(true);

    protected readonly progressState = signal<InfoState | null>(null);

    protected readonly isGenerating = computed(() => {
        const type = this.progressState()?.type;
        return type === 'init' || type === 'progress';
    });

    protected readonly isCanvasReady = signal<boolean>(false);

    private imageObject?: ImageObject;

    private availableTiles!: TileModel[];

    protected readonly canvasActions: CanvasAction[] = [
        {
            iconName: 'crop',
            visibility: signal('enabled'),
            tooltipKey: 'tool.ribbon.takeSnapshot',
            onClick: () => this.canvasToolkit.openTakeSnapshotDialog(this.activeCanvas, 'generating_snapshot.png'),
        },
        {
            iconName: 'recenter',
            visibility: signal('enabled'),
            tooltipKey: 'tool.ribbon.focusOnImage',
            onClick: () => {
                this.focusOnImage();
                this.activeCanvas.redraw();
            },
        },
        {
            iconName: 'graph_3',
            tooltipKey: 'tool.ribbon.toggleMeshVisibility',
            onClick: () => this.toggleMeshVisibility(),
            visibility: signal('enabled'),
            pressed: this.isMeshVisible,
        },
        {
            iconName: 'image',
            tooltipKey: 'tool.ribbon.toggleImageVisibility',
            onClick: () => this.toggleImageVisibility(),
            visibility: signal('enabled'),
            pressed: this.isImageVisible,
        },
    ];

    private activeCanvas!: IActiveCanvas;

    private readonly store = inject(Store);

    protected readonly translate = inject(TranslateService);

    private readonly destroyRef = inject(DestroyRef);

    private readonly snackbar = inject(IdsSnackbar);

    private readonly dialog = inject(IdsDialog);

    private readonly generationHub = inject(MosaicGenerationHub);

    private readonly generationState = inject(MosaicGenerationState);

    public ngOnInit(): void {
        this.subscribeOnGenerationProgress();
        this.subscribeOnSectorsMeshReceived();
        this.subscribeOnMeshGenerationFinished();
        this.subscribeOnGenerationAborted();
        this.subscribeOnMeshVisibilityChange();
        this.destroyRef.onDestroy(() => this.stopGeneration());
    }

    private async onCanvasReady(shouldFocusOnObject: boolean): Promise<void> {
        const mosaicConfig = this.store.selectSignal(selectMosaicConfig)()!;

        this.imageObject = await CanvasToolkit.createImageObject(mosaicConfig);
        this.imageObject.setVisibility(this.isImageVisible());
        this.activeCanvas.addCanvasObject(this.imageObject);
        if (shouldFocusOnObject) {
            this.focusOnImage();
        }

        this.activeCanvas.redraw();

        this.initSectors();
        this.isCanvasReady.set(true);
    }

    protected requestGeneration(): void {
        const hasTiles = this.generationState.getGenerationSummary().tileCount > 0;
        if (hasTiles) {
            this.confirmAndGenerateAgain();
        } else {
            this.startGeneration();
        }
    }

    private confirmAndGenerateAgain(): void {
        const dialogData: DialogData = {
            title: this.translate.instant('tool.generation.generateAgain'),
            message: this.translate.instant('tool.generation.generateAgainWarning'),
        };

        this.dialog
            .open<boolean, DialogData>(Dialog, { data: dialogData })
            .closed.pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((result) => {
                if (result) {
                    this.startGeneration();
                }
            });
    }

    protected stopGeneration(): void {
        this.progressState.set({ type: 'stopped', ...this.generationState.getGenerationSummary() });
        this.generationHub.stopConnection();
    }

    private startGeneration(): void {
        this.generationState.clearGeneratedTiles();
        this.activeCanvas.redraw();
        this.availableTiles = this.getAvailableTiles();
        this.progressState.set({ type: 'init' });

        this.generationHub
            .restartConnection()
            .then(() => this.initTriangulation())
            .catch(() => this.failGeneration('tool.generation.message.errorOnServerConnection'));
    }

    private initTriangulation(): void {
        const { base64Image } = this.store.selectSignal(selectMosaicConfig)()!;
        const sectorsSchemas: SectorSchema[] = this.store.selectSignal(selectSectors)();
        const initMosaicGenerationRequest = this.generationState.buildInitMosaicRequest(base64Image, this.imageObject!.size, sectorsSchemas);

        this.generationHub
            .initMosaicTriangulation(initMosaicGenerationRequest)
            .catch(() => this.failGeneration('tool.generation.message.errorOnSectorsMeshGeneration'));
    }

    private subscribeOnGenerationProgress(): void {
        this.generationHub.sectionGenerated$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((sectionGenerationResult) => {
            const sectionTileObjects: GeneratedTileModel[] = [];

            for (const tileTransform of sectionGenerationResult.tilesTransforms) {
                const tile: TileModel = this.availableTiles.find((t) => t.id === tileTransform.tileId)!;
                const worldTileVertices: Vector[] = transformPolygon(tile.vertices, tileTransform.position, tileTransform.angle);
                const tileObject: TileObject = new TileObject(worldTileVertices, tile.color);
                this.activeCanvas.addCanvasObject(tileObject);
                sectionTileObjects.push({ tileObject, tile });
            }

            this.generationState.addSectionTilesObjects(sectionGenerationResult.sectorId, sectionTileObjects);
            this.progressState.set(this.generationState.getGenerationProgress(sectionGenerationResult.sectorId));

            this.activeCanvas.redraw();
        });
    }

    private subscribeOnSectorsMeshReceived(): void {
        this.generationHub.sectionsMeshReceived$
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((sectorsTriangulations: SectorTriangulationMeshPartsModel[]) => {
                const sectorsSchemas: SectorSchema[] = this.store.selectSignal(selectSectors)();
                this.createSectorsMeshCanvasObjects(sectorsTriangulations, sectorsSchemas);
                this.generationState.fillSectorsGenerationInfo(sectorsTriangulations);

                const tiles: TileRequestModel[] = this.availableTiles.map((tile) => ({
                    color: tile.color,
                    id: tile.id,
                    vertices: tile.vertices,
                }));

                this.generationHub
                    .startLongRunningTask(tiles)
                    .catch(() => this.failGeneration('tool.generation.message.errorOnStartingMosaicGeneration'));
            });
    }

    private subscribeOnMeshGenerationFinished(): void {
        this.generationHub.generationFinished$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
            this.progressState.set({ type: 'done', ...this.generationState.getGenerationSummary() });
        });
    }

    private subscribeOnGenerationAborted(): void {
        this.generationHub.generationAbortedWithError$
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.failGeneration('tool.generation.message.errorOnMosaicGeneration'));
    }

    private subscribeOnMeshVisibilityChange(): void {
        this.showMesh$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((shouldShowMesh) => {
            for (const sector of this.generationState.getSectors()) {
                sector.setSectorMeshVisibility(shouldShowMesh);
            }

            this.activeCanvas.redraw();
        });
    }

    private createSectorsMeshCanvasObjects(sectorsTriangulations: SectorTriangulationMeshPartsModel[], sectors: SectorSchema[]): void {
        for (let i = 0; i < sectors.length; ++i) {
            const sectorSchema: SectorSchema = sectors[i];
            const sectorInfo = this.generationState.getSectorById(sectorSchema.id);
            const sectorPartsCanvasObjects: CanvasObject[] = [];

            for (const sectorPart of sectorsTriangulations[i].parts) {
                const canvasObject = this.createSectorMeshObject(sectorSchema, sectorPart, i);
                this.activeCanvas.addCanvasObject(canvasObject);
                sectorPartsCanvasObjects.push(canvasObject);
            }

            sectorInfo.setSectorVisualObjects(sectorPartsCanvasObjects);
            sectorInfo.setSectorMeshVisibility(this.isMeshVisible());
        }

        this.activeCanvas.redraw();
    }

    private initSectors(): void {
        const sectorsSchemas: SectorSchema[] = this.store.selectSignal(selectSectors)();
        this.generationState.initGeneratedSectorsData(sectorsSchemas);
        this.initSectorsMeshes(sectorsSchemas);
    }

    private initSectorsMeshes(sectorsSchemas: SectorSchema[]): void {
        for (let i = 0; i < sectorsSchemas.length; ++i) {
            const sectorInfo = this.generationState.getSectorById(sectorsSchemas[i].id);
            const canvasObject = this.createSectorContourObject(sectorsSchemas[i], i);
            this.activeCanvas.addCanvasObject(canvasObject);
            sectorInfo.visualObjects.push(canvasObject);
        }

        this.activeCanvas.redraw();
    }

    private createSectorMeshObject(sectorSchema: SectorSchema, sectorPart: SectorTriangulationMeshModel, index: number): TriangulatedContourObject {
        return new TriangulatedContourObject(sectorPart.triangles, sectorPart.contour, sectorSchema.color, 10 + index);
    }

    private createSectorContourObject(sectorSchema: SectorSchema, index: number): ClosedContourObject {
        return new ClosedContourObject([...sectorSchema.vertices], sectorSchema.color, 10 + index);
    }

    private getAvailableTiles(): TileModel[] {
        const tilesSets = this.store.selectSignal(selectTilesSets)();
        return tilesSets.flatMap((x) => x.tiles);
    }

    protected toggleMeshVisibility(): void {
        const isVisible = !this.isMeshVisible();
        this.showMesh$.next(isVisible);
        this.isMeshVisible.set(isVisible);
    }

    protected toggleImageVisibility(): void {
        const isVisible = !this.isImageVisible();
        this.imageObject!.setVisibility(isVisible);
        this.activeCanvas.redraw();
        this.isImageVisible.set(isVisible);
    }

    private failGeneration(messageKey: string): void {
        if (!this.isGenerating()) {
            return;
        }

        this.stopGeneration();
        this.snackbar.open(this.translate.instant(messageKey), { variant: 'danger' });
    }

    public sectionEntered(activeCanvas: IActiveCanvas, shouldFocusOnObject: boolean): ToolViewInitSetting {
        this.activeCanvas = activeCanvas;

        this.onCanvasReady(shouldFocusOnObject);

        return { canvasActions: this.canvasActions };
    }

    private focusOnImage(): void {
        const zoom = CanvasToolkit.calculateZoomForImage(this.imageObject!.size, this.activeCanvas.viewport());
        this.activeCanvas.setViewport(zoom, Vector.zero);
    }
}
