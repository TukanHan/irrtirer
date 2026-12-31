import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Bounds } from 'active-canvas';
import { IdsFramedButton } from 'irr-design-system/action';
import { IdsColorInput } from 'irr-design-system/color-input';
import { IdsTextInput } from 'irr-design-system/text-input';
import { TileModel } from '../../../core/models/mosaic-project.model';
import { SizeDisplayPipe } from '../../../core/pipes/size-display.pipe';
import { selectTilesSets } from '../../../core/state/mosaic-project/mosaic-project.selectors';
import { PanelHeader } from '../../../shared/panel-header/panel-header';
import { TileSelection } from '../../../shared/tile-selection/tile-selection';
import { TrayEventBus } from '../tray-event-bus';

@Component({
    selector: 'app-tile-detail',
    imports: [TranslatePipe, IdsFramedButton, IdsColorInput, IdsTextInput, PanelHeader, SizeDisplayPipe],
    template: `
        <app-panel-header [title]="'tool.tiles.details.title' | translate" [description]="'tool.tiles.details.description' | translate" />

        <div class="flex flex-row gap-2.5">
            <ids-framed-button class="flex-1" (clicked)="navigateToMenu()"> {{ 'common.return' | translate }} </ids-framed-button>
        </div>

        <div class="flex flex-1 flex-col gap-4">
            @if (tile(); as tile) {
                <ids-text-input readonly [value]="tile.id" [label]="'tool.tiles.details.tileId' | translate" />
                <ids-color-input readonly [value]="tile.color" [label]="translate.instant('tool.tiles.details.tileColor')" />
                <ids-text-input readonly [value]="size() | sizeDisplay" [label]="'tool.tiles.details.tileSize' | translate" />
            } @else {
                <div class="m-auto empty-state">{{ 'tool.tiles.details.tileNoExist' | translate }}</div>
            }
        </div>
    `,
    host: { class: 'flex flex-1 flex-col gap-5' },
})
export class TileDetail implements OnInit {
    protected readonly tile = signal<TileModel | null>(null);

    protected readonly size = computed(() => {
        const tile = this.tile();
        return tile && Bounds.ofPoints(tile.vertices).toRect();
    });

    private readonly route = inject(ActivatedRoute);

    private readonly store = inject(Store);

    private readonly router = inject(Router);

    private readonly eventBus = inject(TrayEventBus);

    private readonly selection = inject(TileSelection);

    protected readonly translate = inject(TranslateService);

    public ngOnInit(): void {
        const tileId = this.route.snapshot.paramMap.get('id');
        if (tileId) {
            const tileModel = this.getTileModel(tileId);
            if (tileModel) {
                this.tile.set(tileModel);
                this.selection.select(tileId);
                this.eventBus.emitTilePreviewed(tileModel);
            }
        }
    }

    private getTileModel(id: string): TileModel | undefined {
        const tilesSets = this.store.selectSignal(selectTilesSets)();
        return tilesSets.flatMap((tilesSets) => tilesSets.tiles).find((x) => x.id === id);
    }

    protected navigateToMenu(): void {
        this.router.navigate(['/tool/tray']);
    }
}
