import { AfterViewInit, Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { outputToObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CanvasApi } from 'active-canvas';
import { TileModel, TilesSet } from '../../core/models/mosaic-project.model';
import { selectTilesSets } from '../../core/state/mosaic-project/mosaic-project.selectors';
import { Layer } from '../../shared/canvas-objects/layer';
import { TileObject } from '../../shared/canvas-objects/tile/tile-object';
import { TilesSetFrameObject } from '../../shared/canvas-objects/tile/tiles-set-frame-object';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView, ToolViewInitSetting } from '../tool-view.interface';
import { TileSelection } from './tile-selection';
import { PlacedTile } from './tiles-layout/tile-rows';
import { layoutTilesSets, PlacedTilesSet } from './tiles-layout/tiles-sets-layout';
import { TrayEventBus } from './tray-event-bus';

const PREVIEWED_AREA_RATIO = 2;

@Component({
    selector: 'app-tray',
    imports: [RouterOutlet],
    providers: [TrayEventBus, TileSelection],
    template: `<router-outlet />`,
    host: { class: 'flex flex-col min-h-full' },
})
export class Tray implements ToolView, AfterViewInit {
    private readonly store = inject(Store);

    private readonly route = inject(ActivatedRoute);

    private readonly destroyRef = inject(DestroyRef);

    private readonly canvasToolkit = inject(CanvasToolkit);

    private readonly eventBus = inject(TrayEventBus);

    private readonly selection = inject(TileSelection);

    private readonly tilesSets$: Observable<TilesSet[]> = this.store.select(selectTilesSets);

    private activeCanvas!: CanvasApi;

    private readonly tileObjects = new Map<string, TileObject>();

    protected readonly selectionChangeEffect = effect(() => this.markSelectedTile());

    public ngAfterViewInit(): void {
        queueMicrotask(() => {
            this.subscribeOnTilesSetsChange();
            this.subscribeOnTilePreview();
            this.subscribeOnEmptyCanvasClick();
        });
    }

    private subscribeOnTilesSetsChange(): void {
        this.tilesSets$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((tilesSets) => this.drawTilesSets(tilesSets));
    }

    private subscribeOnTilePreview(): void {
        this.eventBus.tilePreviewed$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((tile) => this.travelToTile(tile));
    }

    private subscribeOnEmptyCanvasClick(): void {
        outputToObservable(this.activeCanvas.clicked)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.clearSelectionOnList());
    }

    private clearSelectionOnList(): void {
        if (this.isListShown()) {
            this.selection.clear();
        }
    }

    private isListShown(): boolean {
        return this.route.firstChild?.routeConfig?.path === '';
    }

    private travelToTile({ id }: TileModel): void {
        const tileObject = this.tileObjects.get(id);

        if (tileObject) {
            this.activeCanvas.showArea(tileObject.getBounds().scaledBy(PREVIEWED_AREA_RATIO));
        }
    }

    public sectionEntered(activeCanvas: CanvasApi): ToolViewInitSetting {
        this.activeCanvas = activeCanvas;
        return {
            canvasActions: [
                {
                    iconName: 'crop',
                    visibility: signal('enabled'),
                    tooltipKey: 'tool.ribbon.takeSnapshot',
                    onClick: () => this.takeSnapshot(),
                },
            ],
        };
    }

    private takeSnapshot(): void {
        this.selection.clear();
        this.canvasToolkit.openTakeSnapshotDialog(this.activeCanvas, 'sectors_snapshot.png');
    }

    private drawTilesSets(tilesSets: TilesSet[]): void {
        this.activeCanvas.removeObjects();
        this.tileObjects.clear();

        for (const placedTilesSet of layoutTilesSets(tilesSets)) {
            this.drawFrame(placedTilesSet);
            placedTilesSet.tiles.forEach((placedTile) => this.drawTile(placedTile));
        }

        this.markSelectedTile();
    }

    private markSelectedTile(): void {
        const selectedTileId = this.selection.selectedTileId();
        this.tileObjects.forEach((tileObject, tileId) => tileObject.setSelected(tileId === selectedTileId));
    }

    private selectClickedTile({ id }: TileModel): void {
        if (this.isListShown()) {
            this.selection.toggle(id);
        }
    }

    private drawFrame({ tilesSet, frame, frameScale }: PlacedTilesSet): void {
        const frameObject = new TilesSetFrameObject(tilesSet.name, tilesSet.tiles.length, frame, frameScale);
        this.activeCanvas.addCanvasObject(frameObject, Layer.TilesSetFrames);
    }

    private drawTile({ tile, position }: PlacedTile): void {
        const tileObject = new TileObject(tile, position);
        tileObject.onClick = () => this.selectClickedTile(tile);
        this.tileObjects.set(tile.id, tileObject);
        this.activeCanvas.addCanvasObject(tileObject, Layer.Tiles);
    }
}
