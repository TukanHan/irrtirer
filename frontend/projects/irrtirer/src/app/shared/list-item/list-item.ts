import { CdkDrag } from '@angular/cdk/drag-drop';
import { booleanAttribute, Component, inject, input } from '@angular/core';

@Component({
    selector: 'app-list-item',
    template: `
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
