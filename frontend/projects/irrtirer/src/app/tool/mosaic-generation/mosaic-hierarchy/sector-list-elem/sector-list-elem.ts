import { SlicePipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { ExpandablePanel } from '../../../../shared/expandable-panel/expandable-panel';
import { ListItem } from '../../../../shared/list-item/list-item';
import { PagedList } from '../../../../shared/paged-list/paged-list';
import { ScrollIntoViewWhen } from '../../../../shared/scroll-into-view-when/scroll-into-view-when';
import { TileSelection } from '../../../../shared/tile-selection/tile-selection';
import { TileThumbnail } from '../../../../shared/tile-thumbnail/tile-thumbnail';
import { GeneratedSectorModel, GeneratedTileModel } from '../../mosaic-generation.interface';

@Component({
    selector: 'app-sector-list-elem',
    imports: [IdsIcon, IdsFlatButton, ExpandablePanel, TranslatePipe, PagedList, ListItem, ScrollIntoViewWhen, SlicePipe, TileThumbnail],
    template: `
        <app-list-item class="pl-6!">
            <span class="mr-2.5 inline-block size-2.5 rounded-full" [style.background-color]="sector().schema.color"></span>
            {{ sector().schema.name }}
            <ids-flat-button
                actions
                class="button-size-8 button-content-fg-muted"
                [ariaLabel]="(areTilesVisible() ? 'tool.generation.sectorList.hideTiles' : 'tool.generation.sectorList.showTiles') | translate"
                (clicked)="toggleTilesVisibility()"
            >
                <ids-icon [name]="areTilesVisible() ? 'visibility' : 'visibility_off'" />
            </ids-flat-button>
            <ids-flat-button
                actions
                class="button-size-8 button-content-fg-muted"
                [ariaLabel]="sector().schema.name"
                [expanded]="isOpen()"
                (clicked)="toggleTilesList()"
            >
                <ids-icon class="chevron icon-weight-400" name="keyboard_arrow_up" [class.closed]="!isOpen()" />
            </ids-flat-button>
        </app-list-item>
        <app-expandable-panel class="gap-1.5" [isOpen]="isOpen()">
            @let tiles = sector().tiles();
            @if (tiles.length) {
                <app-paged-list class="mt-1.5" [items]="tiles" [shownItem]="selectedTile()">
                    <ng-template #element let-generatedTile>
                        @let isSelected = generatedTile === selectedTile();
                        <app-list-item
                            class="cursor-pointer py-2! pl-6!"
                            [selected]="isSelected"
                            [appScrollIntoViewWhen]="isSelected"
                            (mousedown)="toggleSelection(generatedTile)"
                        >
                            <span class="flex items-center gap-3">
                                <app-tile-thumbnail [tile]="generatedTile.tile" />
                                {{ generatedTile.tile.id | slice: 0 : 8 }}
                            </span>
                        </app-list-item>
                    </ng-template>
                </app-paged-list>
            } @else {
                <span class="mx-auto mt-1.5 empty-state">{{ 'tool.generation.sectorList.noTiles' | translate }}</span>
            }
        </app-expandable-panel>
    `,
})
export class SectorListElem {
    public readonly sector = input.required<GeneratedSectorModel>();

    public readonly tilePreviewed = output<GeneratedTileModel>();

    private readonly selection = inject(TileSelection);

    protected readonly selectedTile = computed(() => {
        const tiles = this.sector().tiles();
        const selectedTileId = this.selection.selectedTileId();

        return tiles.find(({ tile }) => tile.id === selectedTileId) ?? null;
    });

    protected readonly isOpen = linkedSignal<GeneratedTileModel | null, boolean>({
        source: this.selectedTile,
        computation: (tile, previous) => tile !== null || (previous?.value ?? false),
    });

    protected readonly areTilesVisible = computed(() => this.sector().areTilesVisible());

    protected toggleSelection(generatedTile: GeneratedTileModel): void {
        this.selection.toggle(generatedTile.tile.id);

        if (this.selectedTile() === generatedTile) {
            this.sector().setTilesVisibility(true);
            this.tilePreviewed.emit(generatedTile);
        }
    }

    protected toggleTilesList(): void {
        this.isOpen.update((value) => !value);
    }

    protected toggleTilesVisibility(): void {
        this.sector().setTilesVisibility(!this.areTilesVisible());
    }
}
