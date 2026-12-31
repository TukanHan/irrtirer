import { Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { outputToObservable, takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { CanvasApi } from 'active-canvas';
import { IdsFramedButton } from 'irr-design-system/action';
import { IdsDialog } from 'irr-design-system/dialog';
import { selectMosaicConfig } from '../../core/state/mosaic-project/mosaic-project.selectors';
import { ImageObject } from '../../shared/canvas-objects/image-object';
import { Layer } from '../../shared/canvas-objects/layer';
import { Dialog } from '../../shared/dialog/dialog';
import { DialogData } from '../../shared/dialog/dialog-data.interface';
import { PanelHeader } from '../../shared/panel-header/panel-header';
import { TileSelection } from '../../shared/tile-selection/tile-selection';
import { CanvasAction } from '../canvas-actions/canvas-action.interface';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView, ToolViewInitSetting } from '../tool-view.interface';
import { MosaicGenerationState } from './mosaic-generation-state';
import { GeneratedSectorModel, GeneratedTileModel } from './mosaic-generation.interface';
import { MosaicGenerator } from './mosaic-generator';
import { MosaicHierarchy } from './mosaic-hierarchy/mosaic-hierarchy';
import { ProgressInfo } from './progress-info/progress-info';

@Component({
    selector: 'app-mosaic-generation',
    imports: [IdsFramedButton, MosaicHierarchy, PanelHeader, ProgressInfo, TranslatePipe],
    providers: [TileSelection],
    template: `
        <app-panel-header [title]="'tool.nav.generation' | translate" [description]="'tool.generation.description' | translate" />

        @if (generator.isGenerating()) {
            <ids-framed-button (clicked)="generator.stop()">{{ 'tool.generation.stop' | translate }}</ids-framed-button>
        } @else {
            <ids-framed-button variant="accent" (clicked)="requestGeneration()">
                {{ (generator.progress() ? 'tool.generation.generateAgain' : 'tool.generation.generate') | translate }}
            </ids-framed-button>
        }

        @let progress = generator.progress();
        @if (progress) {
            <app-progress-info [infoState]="progress" [isOutdated]="generator.isOutdated()" />
        }

        <app-mosaic-hierarchy />
    `,
    host: { class: 'flex flex-col gap-5' },
})
export class MosaicGeneration implements ToolView {
    private readonly canvasToolkit = inject(CanvasToolkit);

    private readonly isImageVisible = signal<boolean>(false);

    private readonly isMeshVisible = signal<boolean>(true);

    private imageObject?: ImageObject;

    private readonly canvasActions: CanvasAction[] = [
        {
            iconName: 'crop',
            visibility: signal('enabled'),
            tooltipKey: 'tool.ribbon.takeSnapshot',
            onClick: () => this.canvasToolkit.openTakeSnapshotDialog(this.activeCanvas, 'generating_snapshot.png'),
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

    private activeCanvas!: CanvasApi;

    private readonly store = inject(Store);

    private readonly translate = inject(TranslateService);

    private readonly destroyRef = inject(DestroyRef);

    private readonly dialog = inject(IdsDialog);

    protected readonly generator = inject(MosaicGenerator);

    private readonly generationState = inject(MosaicGenerationState);

    private readonly selection = inject(TileSelection);

    private readonly sectors$ = toObservable(this.generationState.sectors);

    protected readonly selectionChangeEffect = effect(() => this.markSelectedTile());

    private async onCanvasReady(shouldFocusOnObject: boolean): Promise<void> {
        const mosaicConfig = this.store.selectSignal(selectMosaicConfig)()!;

        this.imageObject = await CanvasToolkit.createImageObject(mosaicConfig);
        if (this.destroyRef.destroyed) {
            return;
        }

        this.imageObject.setVisibility(this.isImageVisible());
        if (shouldFocusOnObject) {
            this.activeCanvas.showArea(this.imageObject.getBounds(), 'instant');
        }

        this.sectors$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((sectors) => this.drawScene(sectors));
        this.generator.tilesAdded$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((tiles) => this.addTilesToCanvas(tiles));
        this.subscribeOnTilePreview();
        this.subscribeOnEmptyCanvasClick();
    }

    private subscribeOnTilePreview(): void {
        this.selection.tilePreviewed$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((tileId) => this.travelToTile(tileId));
    }

    private travelToTile(tileId: string): void {
        for (const sector of this.generationState.sectors()) {
            const generatedTile = sector.findTile(tileId);

            if (generatedTile) {
                sector.setTilesVisibility(true);
                this.activeCanvas.showArea(generatedTile.tileObject.getPreviewedArea());
            }
        }
    }

    private subscribeOnEmptyCanvasClick(): void {
        outputToObservable(this.activeCanvas.clicked)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.selection.clear());
    }

    private markSelectedTile(): void {
        const selectedTileId = this.selection.selectedTileId();
        const tiles = this.generationState.sectors().flatMap((sector) => sector.tiles());

        tiles.forEach(({ tile, tileObject }) => tileObject.setSelected(tile.id === selectedTileId));
    }

    private drawScene(sectors: GeneratedSectorModel[]): void {
        this.activeCanvas.removeObjects();
        this.activeCanvas.addCanvasObject(this.imageObject!, Layer.Image);

        for (const sector of sectors) {
            sector.setSectorMeshVisibility(this.isMeshVisible());
            sector.visualObjects.forEach((visualObject) => this.activeCanvas.addCanvasObject(visualObject, Layer.Sectors));
            this.addTilesToCanvas(sector.tiles());
        }
    }

    private addTilesToCanvas(tiles: GeneratedTileModel[]): void {
        tiles.forEach(({ tile, tileObject }) => {
            tileObject.onClick = () => this.selection.toggle(tile.id);
            this.activeCanvas.addCanvasObject(tileObject, Layer.Tiles);
        });
    }

    protected requestGeneration(): void {
        if (this.generationState.hasTiles()) {
            this.confirmAndGenerateAgain();
        } else {
            this.startGeneration();
        }
    }

    private startGeneration(): void {
        this.selection.clear();
        this.generator.start();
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

    private toggleMeshVisibility(): void {
        const isVisible = !this.isMeshVisible();
        this.generationState.sectors().forEach((sector) => sector.setSectorMeshVisibility(isVisible));
        this.isMeshVisible.set(isVisible);
    }

    private toggleImageVisibility(): void {
        const isVisible = !this.isImageVisible();
        this.imageObject!.setVisibility(isVisible);
        this.isImageVisible.set(isVisible);
    }

    public sectionEntered(activeCanvas: CanvasApi, shouldFocusOnObject: boolean): ToolViewInitSetting {
        this.activeCanvas = activeCanvas;

        this.generator.loadSectorsWhenEmpty();
        this.onCanvasReady(shouldFocusOnObject);

        return { canvasActions: this.canvasActions };
    }
}
