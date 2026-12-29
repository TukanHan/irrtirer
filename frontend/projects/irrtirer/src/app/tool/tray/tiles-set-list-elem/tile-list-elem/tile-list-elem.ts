import { SlicePipe } from '@angular/common';
import { afterRenderEffect, Component, computed, ElementRef, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsMenu, IdsMenuItem, IdsMenuTrigger } from 'irr-design-system/menu';
import { TileModel } from '../../../../core/models/mosaic-project.model';
import { ListItem } from '../../../../shared/list-item/list-item';
import { TileThumbnail } from '../../../../shared/tile-thumbnail/tile-thumbnail';
import { TileSelection } from '../../tile-selection';
import { TrayEventBus } from '../../tray-event-bus';

@Component({
    selector: 'app-tile-list-elem',
    imports: [IdsFlatButton, IdsMenu, IdsMenuItem, IdsMenuTrigger, TranslatePipe, IdsIcon, ListItem, SlicePipe, TileThumbnail],
    template: `
        <app-list-item class="cursor-pointer gap-3 py-2!" [selected]="isSelected()" (mousedown)="toggleSelection()">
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
    host: { class: 'block scroll-my-5' },
})
export class TileListElem {
    public readonly tile = input.required<TileModel>();

    private readonly router = inject(Router);

    private readonly selection = inject(TileSelection);

    private readonly eventBus = inject(TrayEventBus);

    protected readonly isSelected = computed(() => this.selection.selectedTileId() === this.tile().id);

    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

    protected readonly scrollEffect = afterRenderEffect(() => {
        if (this.isSelected()) {
            this.scrollToWhenExpanded();
        }
    });

    private async scrollToWhenExpanded(): Promise<void> {
        const row = this.host.nativeElement;
        const expandAnimations = row.closest('app-expandable-panel')?.getAnimations() ?? [];

        await Promise.allSettled(expandAnimations.map(({ finished }) => finished));
        row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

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
