import { Component, DestroyRef, inject, input } from '@angular/core';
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
import { TilesGroup } from '../../../shared/tiles-group/tiles-group';

@Component({
    selector: 'app-tiles-set-list-elem',
    imports: [IdsFlatButton, IdsIcon, IdsMenu, IdsMenuItem, IdsMenuSeparator, IdsMenuTrigger, TilesGroup, TranslatePipe],
    template: `
        @let tilesSetValue = tilesSet();
        <app-tiles-group [name]="tilesSetValue.name" [tiles]="tilesSetValue.tiles">
            {{ tilesSetValue.name }}
            <span class="block caption">{{ 'tool.tiles.menu.tilesCount' | translate: { count: tilesSetValue.tiles.length } }}</span>
            <ids-flat-button
                actions
                class="button-size-8 button-content-fg-muted"
                [ariaLabel]="'common.moreActions' | translate"
                [idsMenuTriggerFor]="tilesSetMenu"
            >
                <ids-icon class="icon-weight-400" name="more_vert" />
            </ids-flat-button>

            <ids-menu #tilesSetMenu>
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

            <ng-template #tileActions let-tile>
                <ids-flat-button
                    class="button-size-8 button-content-fg-muted"
                    [ariaLabel]="'common.moreActions' | translate"
                    [idsMenuTriggerFor]="tileMenu"
                >
                    <ids-icon class="icon-weight-400" name="more_vert" />
                </ids-flat-button>

                <ids-menu #tileMenu>
                    <ids-menu-item (clicked)="navigateToTileDetails(tile)">
                        <ids-icon name="page_info" />
                        {{ 'common.details' | translate }}
                    </ids-menu-item>
                </ids-menu>
            </ng-template>
        </app-tiles-group>
    `,
})
export class TilesSetListElem {
    public readonly tilesSet = input.required<TilesSet>();

    private readonly store = inject(Store);

    private readonly dialog = inject(IdsDialog);

    private readonly translate = inject(TranslateService);

    private readonly destroyRef = inject(DestroyRef);

    private readonly router = inject(Router);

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

    protected navigateToTileDetails({ id }: TileModel): void {
        this.router.navigate([`/tool/tray/tile/${id}`]);
    }
}
