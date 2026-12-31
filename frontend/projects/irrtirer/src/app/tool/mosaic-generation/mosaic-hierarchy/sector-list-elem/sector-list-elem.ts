import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { TilesGroup } from '../../../../shared/tiles-group/tiles-group';
import { GeneratedSectorModel } from '../../mosaic-generation.interface';

@Component({
    selector: 'app-sector-list-elem',
    imports: [IdsIcon, IdsFlatButton, TilesGroup, TranslatePipe],
    template: `
        <app-tiles-group indented [name]="sector().schema.name" [tiles]="tiles()">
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
            <span empty class="mx-auto mt-1.5 empty-state">{{ 'tool.generation.sectorList.noTiles' | translate }}</span>
        </app-tiles-group>
    `,
})
export class SectorListElem {
    public readonly sector = input.required<GeneratedSectorModel>();

    protected readonly tiles = computed(() =>
        this.sector()
            .tiles()
            .map(({ tile }) => tile),
    );

    protected readonly areTilesVisible = computed(() => this.sector().areTilesVisible());

    protected toggleTilesVisibility(): void {
        this.sector().setTilesVisibility(!this.areTilesVisible());
    }
}
