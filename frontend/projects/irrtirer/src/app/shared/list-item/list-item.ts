import { CdkDrag } from '@angular/cdk/drag-drop';
import { booleanAttribute, Component, inject, input } from '@angular/core';
import { IdsIcon } from 'irr-design-system/icon';

@Component({
    selector: 'app-list-item',
    imports: [IdsIcon],
    template: `
        @if (isDraggable) {
            <ids-icon class="drag-handle" name="drag_indicator" />
        }
        <ng-content />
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
    public readonly selected = input(false, { transform: booleanAttribute });

    protected readonly isDraggable = !!inject(CdkDrag, { optional: true });
}
