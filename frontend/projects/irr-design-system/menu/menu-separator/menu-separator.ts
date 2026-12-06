import { Component } from '@angular/core';

/**
 * Line between groups of items in an `ids-menu`. Arrow keys skip it.
 * Implements the separator of the [APG Menu Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/).
 */
@Component({
    selector: 'ids-menu-separator',
    host: { role: 'separator' },
    template: '',
    styleUrl: './menu-separator.css',
})
export class IdsMenuSeparator {}
