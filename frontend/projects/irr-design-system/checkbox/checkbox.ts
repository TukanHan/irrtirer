import { booleanAttribute, Component, input, model, output } from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';
import { IdentityGenerator, injectControlId } from 'irr-design-system/internal';

/**
 * Checkbox for an on/off choice, with its label on the right.
 * Bind it to Signal Forms with `[formField]`.
 * Renders a native `<input type="checkbox">`.
 */
@Component({
    selector: 'ids-checkbox',
    hostDirectives: [{ directive: IdentityGenerator, inputs: ['id'] }],
    host: { '[attr.data-hide-label]': "hideLabel() ? '' : null" },
    template: `
        <label class="ids-checkbox-row ids-type-field-label" [for]="identifier()">
            <span class="ids-checkbox-box ids-focus-ring">
                <input
                    type="checkbox"
                    class="ids-checkbox-control"
                    [id]="identifier()"
                    [checked]="checked()"
                    [disabled]="disabled()"
                    [attr.aria-readonly]="readonly() ? 'true' : null"
                    (click)="onClick($event)"
                    (change)="onChange($event)"
                    (blur)="touch.emit()"
                />
                <svg class="ids-checkbox-mark" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-6.5" />
                </svg>
            </span>
            <span class="ids-checkbox-label ids-hideable-label">{{ label() }}</span>
        </label>
    `,
    styleUrls: [
        '../styles/shared/typography/ids-type-field-label.css',
        '../styles/shared/ids-hideable-label.css',
        '../styles/shared/ids-focus-ring.css',
        './checkbox.css',
    ],
})
export class IdsCheckbox implements FormCheckboxControl {
    /** Emitted on blur. Marks the checkbox as touched when bound with `[formField]`. */
    public readonly touch = output();

    /** Whether the checkbox is checked, for two-way binding with `[(checked)]`. Managed by the form when bound with `[formField]`. */
    public readonly checked = model<boolean>(false);

    /** Text next to the checkbox, also its accessible name. */
    public readonly label = input.required<string>();

    /** Hides the label visually; it still names the checkbox for assistive technology. */
    public readonly hideLabel = input<boolean>(false, { transform: booleanAttribute });

    /** Blocks interaction and dims the checkbox. Set by the form when bound with `[formField]`. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** Blocks changing the choice but keeps it readable and focusable. Set by the form when bound with `[formField]`. */
    public readonly readonly = input<boolean>(false, { transform: booleanAttribute });

    protected readonly identifier = injectControlId((id) => `ids-checkbox-${id}`);

    protected onClick(event: Event): void {
        if (this.readonly()) {
            event.preventDefault();
        }
    }

    protected onChange(event: Event): void {
        this.checked.set((event.target as HTMLInputElement).checked);
    }
}
