import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsDialog } from 'irr-design-system/dialog';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsMenu, IdsMenuItem, IdsMenuSeparator, IdsMenuTrigger } from 'irr-design-system/menu';
import { TilesSet } from '../../../core/models/mosaic-project.model';
import { MosaicProjectActions } from '../../../core/state/mosaic-project/mosaic-project.actions';
import { Dialog } from '../../../shared/dialog/dialog';
import { DialogData } from '../../../shared/dialog/dialog-data.interface';
import { ExpandablePanel } from '../../../shared/expandable-panel/expandable-panel';
import { ListItem } from '../../../shared/list-item/list-item';
import { ScrollableList } from '../../../shared/scrollable-list/scrollable-list';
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
        ScrollableList,
        IdsIcon,
        ListItem,
    ],
    template: `
        @let tilesSetValue = tilesSet();
        <app-list-item class="list-elem">
            <span class="block-label">{{ tilesSetValue.name }}</span>
            <div class="flex -m-1.5">
                <ids-flat-button
                    class="button-size-8 button-content-fg-muted"
                    [ariaLabel]="'common.moreActions' | translate"
                    [idsMenuTriggerFor]="menu"
                >
                    <ids-icon class="icon-weight-400" name="more_vert" />
                </ids-flat-button>
                <ids-flat-button
                    class="button-size-8 button-content-fg-muted"
                    [ariaLabel]="(isOpen() ? 'common.collapse' : 'common.expand') | translate"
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
            </div>
        </app-list-item>
        <app-expandable-panel [isOpen]="isOpen()">
            <app-scrollable-list class="mt-1.5" [items]="tilesSetValue.tiles">
                <ng-template #element let-tile>
                    <app-tile-list-elem [tile]="tile" />
                </ng-template>
            </app-scrollable-list>
        </app-expandable-panel>
    `,
})
export class TilesSetListElem {
    public readonly tilesSet = input.required<TilesSet>();

    protected readonly isOpen = signal<boolean>(false);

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
