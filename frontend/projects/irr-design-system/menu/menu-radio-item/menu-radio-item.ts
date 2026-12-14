import { booleanAttribute, Component, computed, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { IdsIcon } from 'irr-design-system/icon';
import { Clickable, IDS_MENU_ITEM, MenuItem } from 'irr-design-system/internal';
import { IdsMenuRadioGroup } from '../menu-radio-group/menu-radio-group';

/**
 * Choice in an `ids-menu-radio-group`, marked with a check when its `value` is the group's. Activating it sets the group's value,
 * closes the menu and returns focus to the trigger.
 */
@Component({
    selector: 'ids-menu-radio-item',
    imports: [IdsIcon],
    providers: [{ provide: IDS_MENU_ITEM, useExisting: IdsMenuRadioItem }],
    template: `
        <button
            #control
            role="menuitemradio"
            tabindex="-1"
            class="ids-menu-item ids-item ids-focus-ring ids-type-body"
            type="button"
            [attr.aria-checked]="checked()"
            [disabled]="disabled()"
            (click)="choose($event)"
        >
            <ng-content />
            <ids-icon class="ids-menu-item-check" name="check" />
        </button>
    `,
    styleUrls: [
        '../../styles/shared/typography/ids-type-body.css',
        '../../styles/shared/ids-item.css',
        '../../styles/shared/ids-focus-ring.css',
        '../../styles/shared/ids-menu-item.css',
        './menu-radio-item.css',
    ],
})
export class IdsMenuRadioItem implements Clickable, MenuItem {
    /** Emitted when the item is activated by click, `Enter` or `Space`, after the group's value is set. */
    public readonly clicked = output<MouseEvent>();

    /** Value the group takes when this item is chosen. */
    public readonly value = input.required<unknown>();

    /** Blocks the item and dims it; arrow keys skip it. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** @internal */
    public readonly nativeControl = viewChild.required<ElementRef<HTMLButtonElement>>('control');

    private readonly group = inject<IdsMenuRadioGroup<unknown>>(IdsMenuRadioGroup);

    protected readonly checked = computed(() => this.group.value() === this.value());

    protected choose(event: MouseEvent): void {
        this.group.value.set(this.value());
        this.clicked.emit(event);
    }
}
