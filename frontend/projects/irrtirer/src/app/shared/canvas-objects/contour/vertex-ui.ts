import { Component, input } from '@angular/core';

/** Circle of a vertex, centered on its host. The states come from the canvas, which handles the pointer. */
@Component({
    selector: 'app-vertex-ui',
    template: `<div class="thumb"></div>`,
    styleUrl: './vertex-ui.css',
    host: {
        '[class.selected]': 'selected()',
        '[class.hovered]': 'hovered()',
        '[class.pressed]': 'pressed()',
    },
})
export class VertexUi {
    public readonly selected = input.required<boolean>();

    public readonly hovered = input.required<boolean>();

    public readonly pressed = input.required<boolean>();
}
