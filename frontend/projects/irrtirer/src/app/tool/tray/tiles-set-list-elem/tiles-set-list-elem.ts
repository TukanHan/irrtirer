import { Component, computed, DestroyRef, inject, input, linkedSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsDialog } from 'irr-design-system/dialog';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsMenu, IdsMenuItem, IdsMenuSeparator, IdsMenuTrigger } from 'irr-design-system/menu';
import { TileModel, TilesSet } from '../../../core/models/mosaic-project.model';
import { MosaicProjectActions } from '../../../core/state/mosaic-project/mosaic-project.actions';
import { Dialog } from '../../../shared/dialog/dialog';
import { DialogData } from '../../../shared/dialog/dialog-data.interface';
import { ExpandablePanel } from '../../../shared/expandable-panel/expandable-panel';
import { ListItem } from '../../../shared/list-item/list-item';
import { PagedList } from '../../../shared/paged-list/paged-list';
import { TileSelection } from '../../../shared/tile-selection/tile-selection';
import { TileListElem } from './tile-list-elem/tile-list-elem';

@Component({
    selector: 'app-tiles-set-list-elem',
    imports: [
        ExpandablePanel,
        IdsFlatButton,
        IdsMenu,
        IdsMenuTrigger,
        IdsMenuItem,
        IdsMenuSeparator,
        TileListElem,
        TranslatePipe,
        PagedList,
        IdsIcon,
        ListItem,
    ],
    template: `
        @let tilesSetValue = tilesSet();
        <app-list-item>
            {{ tilesSetValue.name }}
            <span class="block caption">{{ 'tool.tiles.menu.tilesCount' | translate: { count: tilesSetValue.tiles.length } }}</span>
            <ids-flat-button
                actions
                class="button-size-8 button-content-fg-muted"
                [ariaLabel]="'common.moreActions' | translate"
                [idsMenuTriggerFor]="menu"
            >
                <ids-icon class="icon-weight-400" name="more_vert" />
            </ids-flat-button>
            <ids-flat-button
                actions
                class="button-size-8 button-content-fg-muted"
                [ariaLabel]="tilesSetValue.name"
                [expanded]="isOpen()"
                (clicked)="toggleTilesList()"
            >
                <ids-icon class="chevron icon-weight-400" name="keyboard_arrow_up" [class.closed]="!isOpen()" />
            </ids-flat-button>

            <ids-menu #menu>
                @if (tilesSetValue.source === 'generated') {
                    <ids-menu-item (clicked)="navigateToRandomSetAgain()">
                        <ids-icon name="shuffle" />
                        {{ 'tool.tiles.menu.generateAgain' | translate }}
                    </ids-menu-item>
                    <ids-menu-separator />
                }
                <ids-menu-item variant="danger" (clicked)="removeTilesSet()">
                    <ids-icon name="delete" />
                    {{ 'tool.tiles.menu.removeTilesSet' | translate }}
                </ids-menu-item>
            </ids-menu>
        </app-list-item>
        <app-expandable-panel [isOpen]="isOpen()">
            <app-paged-list class="mt-1.5" [items]="tilesSetValue.tiles" [shownItem]="selectedTile()">
                <ng-template #element let-tile>
                    <app-tile-list-elem [tile]="tile" />
                </ng-template>
            </app-paged-list>
        </app-expandable-panel>
    `,
})
export class TilesSetListElem {
    public readonly tilesSet = input.required<TilesSet>();

    private readonly selection = inject(TileSelection);

    protected readonly selectedTile = computed(() => this.tilesSet().tiles.find((tile) => tile.id === this.selection.selectedTileId()) ?? null);

    protected readonly isOpen = linkedSignal<TileModel | null, boolean>({
        source: this.selectedTile,
        computation: (tile, previous) => tile !== null || (previous?.value ?? false),
    });

    private readonly store = inject(Store);

    private readonly dialog = inject(IdsDialog);

    private readonly translate = inject(TranslateService);

    private readonly destroyRef = inject(DestroyRef);

    private readonly router = inject(Router);

    protected toggleTilesList(): void {
        this.isOpen.update((value) => !value);
    }

    protected removeTilesSet(): void {
        this.showRemoveTilesSetWarning()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((result) => {
                if (result) {
                    this.store.dispatch(MosaicProjectActions.tilesSetRemoved({ removedTilesSet: this.tilesSet() }));
                }
            });
    }

    private showRemoveTilesSetWarning(): Observable<boolean | undefined> {
        const dialogData: DialogData = {
            title: this.translate.instant('tool.tiles.menu.removeTilesSet'),
            message: this.translate.instant('tool.tiles.menu.removeTilesSetQuery', { name: this.tilesSet().name }),
        };

        return this.dialog.open<boolean, DialogData>(Dialog, { data: dialogData }).closed;
    }

    protected navigateToRandomSetAgain(): void {
        this.router.navigate([`/tool/tray/random/${this.tilesSet().id}`]);
    }
}
