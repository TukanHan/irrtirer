import { booleanAttribute, Component, input } from '@angular/core';

@Component({
    selector: 'app-list-item',
    template: `
        <ng-content />
        <div class="actions" (mousedown)="$event.stopPropagation()">
            <ng-content select="[actions]" />
        </div>
    `,
    styleUrl: './list-item.css',
    host: { '[class.selected]': 'selected()' },
})
export class ListItem {
    public readonly selected = input(false, { transform: booleanAttribute });
}
