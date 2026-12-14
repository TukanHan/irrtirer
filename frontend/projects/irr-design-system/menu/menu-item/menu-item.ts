import { booleanAttribute, Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Clickable, IDS_MENU_ITEM, MenuItem, NativeControlHost } from 'irr-design-system/internal';

export type IdsMenuItemVariant = 'neutral' | 'danger';

/** Action in an `ids-menu`. Activating it closes the menu and returns focus to the trigger. */
@Component({
    selector: 'ids-menu-item',
    host: { '[attr.data-variant]': 'variant()' },
    providers: [{ provide: IDS_MENU_ITEM, useExisting: IdsMenuItem }],
    template: `
        <button
            #control
            role="menuitem"
            tabindex="-1"
            class="ids-menu-item ids-item ids-focus-ring ids-type-body"
            type="button"
            [disabled]="disabled()"
            [attr.aria-keyshortcuts]="shortcut() || null"
            (click)="clicked.emit($event)"
        >
            <ng-content />
            @if (shortcut()) {
                <span class="ids-menu-item-shortcut ids-type-caption" aria-hidden="true">{{ shortcut() }}</span>
            }
        </button>
    `,
    styleUrls: [
        '../../styles/shared/typography/ids-type-body.css',
        '../../styles/shared/typography/ids-type-caption.css',
        '../../styles/shared/ids-item.css',
        '../../styles/shared/ids-focus-ring.css',
        '../../styles/shared/ids-menu-item.css',
        './menu-item.css',
    ],
})
export class IdsMenuItem implements Clickable, NativeControlHost, MenuItem {
    /** Emitted when the item is activated by click, `Enter` or `Space`. */
    public readonly clicked = output<MouseEvent>();

    /** Blocks the item and dims it; arrow keys skip it. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** Tone: `danger` for a destructive action. */
    public readonly variant = input<IdsMenuItemVariant>('neutral');

    /**
     * Keyboard shortcut shown at the end of the item and announced through `aria-keyshortcuts`, e.g. `Control+D`.
     * Only describes it: the app handles the keys.
     */
    public readonly shortcut = input<string>('');

    /** @internal */
    public readonly nativeControl = viewChild.required<ElementRef<HTMLButtonElement>>('control');
}
