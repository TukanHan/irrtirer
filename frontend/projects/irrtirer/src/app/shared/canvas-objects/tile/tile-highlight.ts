import { Component, computed, input } from '@angular/core';
import { IdsTooltipPanel } from 'irr-design-system/tooltip';

const NAME_LENGTH = 8;

/** Frames of a tile under the pointer and of a selected one, with the name underneath, placed over the area of the tile on the canvas. */
@Component({
    selector: 'app-tile-highlight',
    imports: [IdsTooltipPanel],
    template: `
        <div class="hover-frame" [style.opacity]="highlightStrength()"></div>
        <div class="selection-frame ids-focus-ring" [style.opacity]="selectionStrength()"></div>
        <div class="name">
            <ids-tooltip-panel [style.opacity]="highlightStrength()" [text]="name()" />
        </div>
    `,
    styleUrls: ['../../../../../../irr-design-system/styles/shared/ids-focus-ring.css', './tile-highlight.css'],
})
export class TileHighlight {
    public readonly tileId = input.required<string>();

    /** Opacity of the neutral frame and the name. */
    public readonly highlightStrength = input.required<number>();

    /** Opacity of the frame of the selection. */
    public readonly selectionStrength = input.required<number>();

    protected readonly name = computed(() => this.tileId().slice(0, NAME_LENGTH));
}
