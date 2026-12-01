import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

/**
 * Borderless link for a horizontal row of links, e.g. a toolbar. An internal link to the current page is underlined by a line of light.
 * Renders a native `<a>`.
 */
@Component({
    selector: 'ids-flat-link',
    imports: [NgTemplateOutlet, RouterLink, RouterLinkActive],
    template: `
        <ng-template #linkContent>
            <ng-content />
        </ng-template>

        @if (linkType() === 'external') {
            <a class="ids-flat-link ids-item ids-focus-ring ids-type-label-lg" [href]="link()" target="_blank" rel="noopener noreferrer">
                <ng-container [ngTemplateOutlet]="linkContent" />
            </a>
        } @else {
            <a class="ids-flat-link ids-item ids-focus-ring ids-type-label-lg" [routerLink]="link()" routerLinkActive ariaCurrentWhenActive="page">
                <ng-container [ngTemplateOutlet]="linkContent" />
                <span class="ids-item-indicator" aria-hidden="true"></span>
            </a>
        }
    `,
    styleUrls: [
        '../../styles/shared/ids-item.css',
        '../../styles/shared/ids-focus-ring.css',
        '../../styles/shared/typography/ids-type-label-lg.css',
        './flat-link.css',
    ],
})
export class IdsFlatLink {
    /** Router path for an `internal` link, full URL for an `external` one. */
    public readonly link = input.required<string>();

    /** `internal` navigates with the Angular router and marks the current page with `aria-current`; `external` opens the URL in a new tab. */
    public readonly linkType = input<'internal' | 'external'>('internal');
}
