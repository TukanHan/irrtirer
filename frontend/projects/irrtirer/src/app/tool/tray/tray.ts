import { AfterViewInit, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { IActiveCanvas } from 'active-canvas';
import { TileModel, TilesSet } from '../../core/models/mosaic-project.model';
import { selectTilesSets } from '../../core/state/mosaic-project/mosaic-project.selectors';
import { TilesSetFrameObject } from '../../shared/canvas-objects/tile/tiles-set-frame-object';
import { TrayTileObject } from '../../shared/canvas-objects/tile/tray-tile-object';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView, ToolViewInitSetting } from '../tool-view.interface';
import { PlacedTile } from './tiles-layout/tile-rows';
import { layoutTilesSets, PlacedTilesSet } from './tiles-layout/tiles-sets-layout';
import { TrayEventBus } from './tray-event-bus';

const PREVIEWED_AREA_RATIO = 2;
const TILE_NAME_LENGTH = 8;

@Component({
    selector: 'app-tray',
    imports: [RouterOutlet],
    providers: [TrayEventBus],
    template: `<router-outlet />`,
    host: { class: 'flex flex-col min-h-full' },
})
export class Tray implements ToolView, AfterViewInit {
    private readonly store = inject(Store);

    private readonly destroyRef = inject(DestroyRef);

    private readonly canvasToolkit = inject(CanvasToolkit);

    private readonly eventBus = inject(TrayEventBus);

    private readonly tilesSets$: Observable<TilesSet[]> = this.store.select(selectTilesSets);

    private activeCanvas!: IActiveCanvas;

    private readonly tileObjects = new Map<string, TrayTileObject>();

    public ngAfterViewInit(): void {
        queueMicrotask(() => {
            this.subscribeOnTilesSetsChange();
            this.subscribeOnTilePreview();
        });
    }

    private subscribeOnTilesSetsChange(): void {
        this.tilesSets$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((tilesSets) => this.drawTilesSets(tilesSets));
    }

    private subscribeOnTilePreview(): void {
        this.eventBus.tilePreviewed$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((tile) => this.travelToTile(tile));
    }

    private travelToTile({ id }: TileModel): void {
        const tileObject = this.tileObjects.get(id);

        if (tileObject) {
            this.activeCanvas.showArea(tileObject.getBounds().scaledBy(PREVIEWED_AREA_RATIO));
        }
    }

    public sectionEntered(activeCanvas: IActiveCanvas): ToolViewInitSetting {
        this.activeCanvas = activeCanvas;
        return {
            canvasActions: [
                {
                    iconName: 'crop',
                    visibility: signal('enabled'),
                    tooltipKey: 'tool.ribbon.takeSnapshot',
                    onClick: () => this.canvasToolkit.openTakeSnapshotDialog(this.activeCanvas, 'sectors_snapshot.png'),
                },
            ],
        };
    }

    private drawTilesSets(tilesSets: TilesSet[]): void {
        this.activeCanvas.removeObjects();
        this.tileObjects.clear();

        for (const placedTilesSet of layoutTilesSets(tilesSets)) {
            this.drawFrame(placedTilesSet);
            placedTilesSet.tiles.forEach((placedTile) => this.drawTile(placedTile));
        }
    }

    private drawFrame({ tilesSet, frame, frameScale }: PlacedTilesSet): void {
        this.activeCanvas.addCanvasObject(new TilesSetFrameObject(tilesSet.name, tilesSet.tiles.length, frame, frameScale));
    }

    private drawTile({ tile, position }: PlacedTile): void {
        const tileObject = new TrayTileObject(tile.id.slice(0, TILE_NAME_LENGTH), tile.vertices, tile.color, position);
        this.tileObjects.set(tile.id, tileObject);
        this.activeCanvas.addCanvasObject(tileObject);
    }
}
