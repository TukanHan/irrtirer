import { Component, computed, input } from '@angular/core';
import { IdsTooltipPanel } from 'irr-design-system/tooltip';

const NAME_LENGTH = 8;

/** Name of a tile, placed under the area of the tile on the canvas. */
@Component({
    selector: 'app-tile-label',
    imports: [IdsTooltipPanel],
    template: `<ids-tooltip-panel class="shrink-0 opacity-(--ac-object-opacity)" [text]="name()" />`,
    host: { class: 'absolute inset-x-0 top-full mt-2 flex justify-center' },
})
export class TileLabel {
    public readonly tileId = input.required<string>();

    protected readonly name = computed(() => this.tileId().slice(0, NAME_LENGTH));
}
