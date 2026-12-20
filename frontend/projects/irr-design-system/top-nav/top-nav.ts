import { Component, input, ViewEncapsulation } from '@angular/core';

/**
 * Horizontal row of `ids-flat-link` links on a line of light; a glow grows above it under the current link.
 * Renders a native `<nav>` landmark.
 */
@Component({
    selector: 'ids-top-nav',
    template: `
        <nav class="ids-top-nav" [attr.aria-label]="ariaLabel() || null">
            <ng-content />
        </nav>
    `,
    styleUrl: './top-nav.css',
    encapsulation: ViewEncapsulation.None,
})
export class IdsTopNav {
    /** Accessible name of the navigation landmark; needed when the page has more than one. */
    public readonly ariaLabel = input<string>('');
}
