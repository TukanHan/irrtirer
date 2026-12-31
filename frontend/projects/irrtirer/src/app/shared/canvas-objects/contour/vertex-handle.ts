import { Component, input } from '@angular/core';

/** Circle of a vertex, centered on its host. The states come from the canvas, which handles the pointer. */
@Component({
    selector: 'app-vertex-handle',
    template: `
        <div class="thumb ids-thumb"></div>
        <div class="selection-ring ids-focus-ring"></div>
    `,
    styleUrls: [
        '../../../../../../irr-design-system/styles/shared/ids-focus-ring.css',
        '../../../../../../irr-design-system/styles/shared/ids-thumb.css',
        './vertex-handle.css',
    ],
    host: {
        '[class.selected]': 'selected()',
        '[class.hovered]': 'hovered()',
        '[class.pressed]': 'pressed()',
    },
})
export class VertexHandle {
    public readonly selected = input.required<boolean>();

    public readonly hovered = input.required<boolean>();

    public readonly pressed = input.required<boolean>();
}
