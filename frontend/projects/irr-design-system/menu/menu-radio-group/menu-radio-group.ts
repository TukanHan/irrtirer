import { Component, input, model } from '@angular/core';

/**
 * Set of `ids-menu-radio-item` in an `ids-menu`, of which one is chosen. Separated from the other items by lines of its own,
 * so it needs no `ids-menu-separator`. Its items carry a check instead of a shortcut.
 * Implements the group of the [APG Menu Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/).
 */
@Component({
    selector: 'ids-menu-radio-group',
    host: { role: 'group', '[attr.aria-label]': 'ariaLabel()' },
    template: '<ng-content />',
    styleUrl: './menu-radio-group.css',
})
export class IdsMenuRadioGroup<T> {
    /** Value of the chosen item; set when the user activates one. */
    public readonly value = model.required<T>();

    /** Accessible name of the set, e.g. what is being chosen. */
    public readonly ariaLabel = input.required<string>();
}
