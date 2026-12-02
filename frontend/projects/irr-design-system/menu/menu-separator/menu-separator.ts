import { Component } from '@angular/core';

/** Line between groups of items in an `ids-menu`. Arrow keys skip it. */
@Component({
    selector: 'ids-menu-separator',
    host: { role: 'separator' },
    template: '',
    styleUrl: './menu-separator.css',
})
export class IdsMenuSeparator {}
