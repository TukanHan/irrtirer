import { AsyncPipe, SlicePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { ExpandablePanel } from '../../../../shared/expandable-panel/expandable-panel';
import { ListItem } from '../../../../shared/list-item/list-item';
import { PagedList } from '../../../../shared/paged-list/paged-list';
import { TileThumbnail } from '../../../../shared/tile-thumbnail/tile-thumbnail';
import { GeneratedSectorModel, GeneratedTileModel } from '../../mosaic-generation.interface';

@Component({
    selector: 'app-sector-list-elem',
    imports: [IdsIcon, IdsFlatButton, AsyncPipe, ExpandablePanel, TranslatePipe, PagedList, ListItem, SlicePipe, TileThumbnail],
    template: `
        <app-list-item>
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
            @let items = items$() | async;
            @if (items && items.length) {
                <app-paged-list class="mt-1.5" [items]="items">
                    <ng-template #element let-generatedTile>
                        <app-list-item class="py-2!">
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

    protected readonly isOpen = signal<boolean>(false);

    protected readonly items$ = computed<Observable<GeneratedTileModel[]>>(() => this.sector().tiles$);

    protected readonly areTilesVisible = signal<boolean>(true);

    protected readonly translate = inject(TranslateService);

    protected toggleTilesList(): void {
        this.isOpen.update((value) => !value);
    }

    protected toggleTilesVisibility(): void {
        this.areTilesVisible.update((value) => !value);
        this.sector().setTilesVisibility(this.areTilesVisible());
    }
}
