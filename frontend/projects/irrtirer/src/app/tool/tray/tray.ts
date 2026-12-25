import { AfterViewInit, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { IActiveCanvas } from 'active-canvas';
import { transformPolygon } from '../../core/helpers/polygon/trigonometry-helper';
import { TilesSet } from '../../core/models/mosaic-project.model';
import { selectTilesSets } from '../../core/state/mosaic-project/mosaic-project.selectors';
import { TileObject } from '../../shared/canvas-objects/tile-object';
import { TilesSetFrameObject } from '../../shared/canvas-objects/tiles-set-frame-object';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView, ToolViewInitSetting } from '../tool-view.interface';
import { PlacedTile } from './tiles-layout/tile-rows';
import { layoutTilesSets, PlacedTilesSet } from './tiles-layout/tiles-sets-layout';

@Component({
    selector: 'app-tray',
    imports: [RouterOutlet],
    template: `<router-outlet />`,
    host: { class: 'flex flex-col min-h-full' },
})
export class Tray implements ToolView, AfterViewInit {
    private readonly store = inject(Store);

    private readonly destroyRef = inject(DestroyRef);

    private readonly canvasToolkit = inject(CanvasToolkit);

    private readonly tilesSets$: Observable<TilesSet[]> = this.store.select(selectTilesSets);

    private activeCanvas!: IActiveCanvas;

    public ngAfterViewInit(): void {
        queueMicrotask(() => this.subscribeOnTilesSetsChange());
    }

    private subscribeOnTilesSetsChange(): void {
        this.tilesSets$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((tilesSets) => this.drawTilesSets(tilesSets));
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

        for (const placedTilesSet of layoutTilesSets(tilesSets)) {
            this.drawFrame(placedTilesSet);
            placedTilesSet.tiles.forEach((placedTile) => this.drawTile(placedTile));
        }

        this.activeCanvas.redraw();
    }

    private drawFrame({ tilesSet, frame, caption }: PlacedTilesSet): void {
        this.activeCanvas.addCanvasObject(new TilesSetFrameObject(tilesSet.name, tilesSet.tiles.length, frame, caption));
    }

    private drawTile({ tile, position }: PlacedTile): void {
        const worldVertices = transformPolygon(tile.vertices, position);
        this.activeCanvas.addCanvasObject(new TileObject(worldVertices, tile.color));
    }
}
