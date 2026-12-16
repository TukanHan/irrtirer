import { booleanAttribute, Component, input } from '@angular/core';

@Component({
    selector: 'app-list-item',
    template: `<ng-content />`,
    styleUrl: './list-item.css',
    host: { '[class.selected]': 'selected()' },
})
export class ListItem {
    public readonly selected = input(false, { transform: booleanAttribute });
}
