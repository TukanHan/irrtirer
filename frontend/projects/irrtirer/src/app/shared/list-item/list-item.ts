import { CdkDrag } from '@angular/cdk/drag-drop';
import { booleanAttribute, Component, inject, input } from '@angular/core';
import { IdsIcon } from 'irr-design-system/icon';

/**
 * A row of a list with the projected text, cut with an ellipsis when it does not fit.
 * Content marked with the `actions` attribute goes to the actions slot on the right; inside a `cdkDrag` the item also shows a drag handle.
 */
@Component({
    selector: 'app-list-item',
    imports: [IdsIcon],
    template: `
        @if (isDraggable) {
            <ids-icon class="drag-handle" name="drag_indicator" />
        }
        <span class="item-label truncate"><ng-content /></span>
        <div class="actions" (mousedown)="$event.stopPropagation()">
            <ng-content select="[actions]" />
        </div>
    `,
    styleUrl: './list-item.css',
    host: {
        '[class.selected]': 'selected()',
        '[class.draggable]': 'isDraggable',
    },
})
export class ListItem {
    /** Highlights the item as the selected one. */
    public readonly selected = input(false, { transform: booleanAttribute });

    protected readonly isDraggable = !!inject(CdkDrag, { optional: true });
}
