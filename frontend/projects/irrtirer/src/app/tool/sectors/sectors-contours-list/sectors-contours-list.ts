import { CdkDragDrop, CdkDropList, CdkDrag } from '@angular/cdk/drag-drop';
import { Component, DestroyRef, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { IdsFlatButton, IdsFramedButton } from 'irr-design-system/action';
import { IdsDialog } from 'irr-design-system/dialog';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsMenu, IdsMenuItem, IdsMenuSeparator, IdsMenuTrigger } from 'irr-design-system/menu';
import { SectorSchema } from '../../../core/models/mosaic-project.model';
import { MosaicProjectActions } from '../../../core/state/mosaic-project/mosaic-project.actions';
import { selectSectors } from '../../../core/state/mosaic-project/mosaic-project.selectors';
import { Dialog } from '../../../shared/dialog/dialog';
import { DialogData } from '../../../shared/dialog/dialog-data.interface';
import { ListItem } from '../../../shared/list-item/list-item';
import { PanelHeader } from '../../../shared/panel-header/panel-header';
import { SectorsEventBus } from '../sectors-event-bus';

@Component({
    selector: 'app-sectors-contours-list',
    host: { class: 'flex flex-1 flex-col gap-5' },
    imports: [
        IdsFramedButton,
        IdsMenuTrigger,
        IdsMenu,
        IdsMenuItem,
        IdsMenuSeparator,
        CdkDropList,
        CdkDrag,
        TranslatePipe,
        IdsFlatButton,
        IdsIcon,
        ListItem,
        PanelHeader,
    ],
    template: `
        <app-panel-header [title]="'tool.nav.sectors' | translate" [description]="'tool.sectors.contourList.description' | translate" />

        <ids-framed-button variant="accent" (clicked)="navigateToNewSectorPanel()">
            {{ 'tool.sectors.contourList.addSector' | translate }}
        </ids-framed-button>

        @if (sectors().length) {
            <div cdkDropList class="flex flex-col gap-1.5" (cdkDropListDropped)="dropSectorBox($event)">
                @for (sector of sectors(); track sector) {
                    <div cdkDrag (mousedown)="toggleSectorOnList(sector)" (cdkDragStarted)="selectSector(sector)">
                        <app-list-item [selected]="sector === selectedSector()">
                            <span class="mr-2.5 inline-block size-2.5 rounded-full" [style.background-color]="sector.color"></span>
                            {{ sector.name }}

                            <ids-flat-button
                                actions
                                class="button-size-8 button-content-fg-muted"
                                [ariaLabel]="'common.moreActions' | translate"
                                [idsMenuTriggerFor]="menu"
                            >
                                <ids-icon class="icon-weight-400" name="more_vert" />
                            </ids-flat-button>

                            <ids-menu #menu>
                                <ids-menu-item (clicked)="navigateToContourPanel(sector)">
                                    <ids-icon name="draw" />
                                    {{ 'tool.sectors.contourList.editContour' | translate }}
                                </ids-menu-item>
                                <ids-menu-item (clicked)="navigateToPropertyPanel(sector)">
                                    <ids-icon name="settings_input_composite" />
                                    {{ 'tool.sectors.contourList.editProperties' | translate }}
                                </ids-menu-item>
                                <ids-menu-separator />
                                <ids-menu-item variant="danger" (clicked)="openRemoveSectorDialog(sector)">
                                    <ids-icon name="delete" />
                                    {{ 'tool.sectors.contourList.removeSector' | translate }}
                                </ids-menu-item>
                            </ids-menu>
                        </app-list-item>
                    </div>
                }
            </div>
        } @else {
            <div class="m-auto empty-state">{{ 'tool.sectors.contourList.noSectors' | translate }}</div>
        }
    `,
})
export class SectorsContoursList implements OnInit, OnDestroy {
    private readonly store = inject(Store);

    protected readonly translate = inject(TranslateService);

    private readonly dialog = inject(IdsDialog);

    private readonly router = inject(Router);

    private readonly destroyRef = inject(DestroyRef);

    protected readonly selectedSector = signal<SectorSchema | null>(null);

    protected readonly sectors = this.store.selectSignal<SectorSchema[]>(selectSectors);

    private readonly sectorsEventBus = inject(SectorsEventBus);

    public ngOnInit(): void {
        this.selectSector(null);
        this.sectorsEventBus.sectorClicked$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((sector) => this.toggleSector(sector));
        this.sectorsEventBus.canvasClicked$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.selectSector(null));
    }

    public ngOnDestroy(): void {
        this.sectorsEventBus.emitSectorListChanged(null);
    }

    protected openRemoveSectorDialog(sector: SectorSchema): void {
        const dialogData: DialogData = {
            title: this.translate.instant('tool.sectors.contourList.removeSector'),
            message: this.translate.instant('tool.sectors.contourList.removeSectorMessage', { sectorName: sector.name }),
        };

        this.dialog
            .open<boolean, DialogData>(Dialog, { data: dialogData })
            .closed.pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((result) => {
                if (result) {
                    this.store.dispatch(MosaicProjectActions.sectorRemoved({ sector }));
                    this.selectSector(this.selectedSector() === sector ? null : this.selectedSector());
                }
            });
    }

    protected emitSectorToEditContour(sector: SectorSchema): void {
        this.sectorsEventBus.emitEditedSectorContour({
            sector: { ...sector, vertices: [...sector.vertices] },
            selectedVertex: sector.vertices.at(-1)!,
        });
    }

    protected navigateToNewSectorPanel(): void {
        this.router.navigate([`/tool/sectors/contour`]);
    }

    protected navigateToContourPanel(sector: SectorSchema): void {
        this.router.navigate([`/tool/sectors/${sector.id}/contour`]);
    }

    protected navigateToPropertyPanel(sector: SectorSchema): void {
        this.router.navigate([`/tool/sectors/${sector.id}/property`]);
    }

    protected emitSectorToEditProperty(sector: SectorSchema): void {
        this.sectorsEventBus.emitEditedSectorProperty({
            sector: sector,
            mesh: null,
            contour: null,
        });
    }

    protected toggleSectorOnList(sector: SectorSchema): void {
        this.toggleSector(sector);

        if (this.selectedSector() === sector) {
            this.sectorsEventBus.emitSectorSelectedOnList(sector);
        }
    }

    private toggleSector(sector: SectorSchema): void {
        this.selectSector(this.selectedSector() === sector ? null : sector);
    }

    protected selectSector(sector: SectorSchema | null): void {
        this.selectedSector.set(sector);
        this.sectorsEventBus.emitSectorListChanged({ selectedSector: sector });
    }

    protected dropSectorBox(event: CdkDragDrop<string[]>): void {
        this.store.dispatch(MosaicProjectActions.sectorShifted({ prevIndex: event.previousIndex, newIndex: event.currentIndex }));
    }
}
