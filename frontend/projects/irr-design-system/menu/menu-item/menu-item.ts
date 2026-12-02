import { booleanAttribute, Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Clickable, NativeControlHost } from 'irr-design-system/internal';

export type IdsMenuItemVariant = 'neutral' | 'danger';

/** Action in an `ids-menu`. Activating it closes the menu and returns focus to the trigger. */
@Component({
    selector: 'ids-menu-item',
    host: { '[attr.data-variant]': 'variant()' },
    template: `
        <button
            #control
            role="menuitem"
            tabindex="-1"
            class="ids-menu-item ids-item ids-focus-ring ids-type-body"
            type="button"
            [disabled]="disabled()"
            (click)="clicked.emit($event)"
        >
            <ng-content />
        </button>
    `,
    styleUrls: [
        '../../styles/shared/typography/ids-type-body.css',
        '../../styles/shared/ids-item.css',
        '../../styles/shared/ids-focus-ring.css',
        './menu-item.css',
    ],
})
export class IdsMenuItem implements Clickable, NativeControlHost {
    /** Emitted when the item is activated by click, `Enter` or `Space`. */
    public readonly clicked = output<MouseEvent>();

    /** Blocks the item and dims it; arrow keys skip it. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** Tone: `danger` for a destructive action. */
    public readonly variant = input<IdsMenuItemVariant>('neutral');

    /** @internal */
    public readonly nativeControl = viewChild.required<ElementRef<HTMLButtonElement>>('control');
}
