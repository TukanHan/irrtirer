import { SlicePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsMenu, IdsMenuItem, IdsMenuTrigger } from 'irr-design-system/menu';
import { TileModel } from '../../../../core/models/mosaic-project.model';
import { ListItem } from '../../../../shared/list-item/list-item';
import { ScrollIntoViewWhen } from '../../../../shared/scroll-into-view-when/scroll-into-view-when';
import { TileSelection } from '../../../../shared/tile-selection/tile-selection';
import { TileThumbnail } from '../../../../shared/tile-thumbnail/tile-thumbnail';
import { TrayEventBus } from '../../tray-event-bus';

@Component({
    selector: 'app-tile-list-elem',
    imports: [IdsFlatButton, IdsMenu, IdsMenuItem, IdsMenuTrigger, TranslatePipe, IdsIcon, ListItem, ScrollIntoViewWhen, SlicePipe, TileThumbnail],
    template: `
        <app-list-item
            class="cursor-pointer gap-3 py-2!"
            [selected]="isSelected()"
            [appScrollIntoViewWhen]="isSelected()"
            (mousedown)="toggleSelection()"
        >
            <span class="flex items-center gap-3">
                <app-tile-thumbnail [tile]="tile()" />
                {{ tile().id | slice: 0 : 8 }}
            </span>
            <ids-flat-button
                actions
                class="button-size-8 button-content-fg-muted"
                [ariaLabel]="'common.moreActions' | translate"
                [idsMenuTriggerFor]="menu"
            >
                <ids-icon class="icon-weight-400" name="more_vert" />
            </ids-flat-button>

            <ids-menu #menu>
                <ids-menu-item (clicked)="navigateToTileDetails()">
                    <ids-icon name="page_info" />
                    {{ 'common.details' | translate }}
                </ids-menu-item>
            </ids-menu>
        </app-list-item>
    `,
    host: { class: 'block' },
})
export class TileListElem {
    public readonly tile = input.required<TileModel>();

    private readonly router = inject(Router);

    private readonly selection = inject(TileSelection);

    private readonly eventBus = inject(TrayEventBus);

    protected readonly isSelected = computed(() => this.selection.selectedTileId() === this.tile().id);

    protected toggleSelection(): void {
        this.selection.toggle(this.tile().id);

        if (this.isSelected()) {
            this.eventBus.emitTilePreviewed(this.tile());
        }
    }

    protected navigateToTileDetails(): void {
        this.router.navigate([`/tool/tray/tile/${this.tile().id}`]);
    }
}
