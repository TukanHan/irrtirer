import { Component, computed, input } from '@angular/core';
import { IdsTooltipPanel } from 'irr-design-system/tooltip';

const NAME_LENGTH = 8;

/** Name of a tile, placed under the area of the tile on the canvas. */
@Component({
    selector: 'app-tile-label',
    imports: [IdsTooltipPanel],
    template: `<ids-tooltip-panel class="opacity-(--ac-object-opacity)" [text]="name()" />`,
    host: { class: 'absolute top-full left-1/2 mt-2 flex -translate-x-1/2' },
})
export class TileLabel {
    public readonly tileId = input.required<string>();

    protected readonly name = computed(() => this.tileId().slice(0, NAME_LENGTH));
}
