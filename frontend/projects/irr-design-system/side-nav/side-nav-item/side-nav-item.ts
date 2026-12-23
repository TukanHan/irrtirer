import { booleanAttribute, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsTooltip } from 'irr-design-system/tooltip';

/**
 * Icon-only router link in an `ids-side-nav`. It is highlighted and marked with `aria-current` while its route is active.
 * Renders a native `<a>`.
 */
@Component({
    selector: 'ids-side-nav-item',
    imports: [RouterLink, RouterLinkActive, IdsTooltip, IdsIcon],
    template: `
        <a
            class="ids-side-nav-item ids-item ids-focus-ring"
            [routerLink]="disabled() ? null : link()"
            routerLinkActive
            ariaCurrentWhenActive="page"
            [attr.role]="disabled() ? 'link' : null"
            [attr.aria-disabled]="disabled() ? 'true' : null"
            [attr.aria-label]="label() || null"
            [attr.tabindex]="disabled() ? -1 : null"
            [idsTooltip]="label()"
            idsTooltipPosition="right"
        >
            <ids-icon class="ids-emphasis-icon" [name]="icon()" />
        </a>
    `,
    styleUrls: [
        '../../styles/shared/ids-item.css',
        '../../styles/shared/ids-focus-ring.css',
        '../../styles/shared/ids-emphasis-icon.css',
        './side-nav-item.css',
    ],
})
export class IdsSideNavItem {
    /** Router path the item navigates to. */
    public readonly link = input.required<string>();

    /** Accessible name, also shown as a tooltip on the right; the item has no visible text. */
    public readonly label = input<string>('');

    /** Material Symbols name of the icon. */
    public readonly icon = input.required<string>();

    /** Dims the item and takes it out of navigation and the tab order. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });
}
