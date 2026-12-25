import { SlicePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsMenu, IdsMenuItem, IdsMenuTrigger } from 'irr-design-system/menu';
import { TileModel } from '../../../../core/models/mosaic-project.model';
import { ListItem } from '../../../../shared/list-item/list-item';
import { TileThumbnail } from '../../../../shared/tile-thumbnail/tile-thumbnail';

@Component({
    selector: 'app-tile-list-elem',
    imports: [IdsFlatButton, IdsMenu, IdsMenuItem, IdsMenuTrigger, TranslatePipe, IdsIcon, ListItem, SlicePipe, TileThumbnail],
    template: `
        <app-list-item class="gap-3 py-2!">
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

    protected navigateToTileDetails(): void {
        this.router.navigate([`/tool/tray/tile/${this.tile().id}`]);
    }
}
