import { booleanAttribute, Component, computed, input, model, output, viewChild } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { IdsFormField } from 'irr-design-system/form';
import { formFieldErrorsId, IdentityGenerator, IDS_OVERLAY_ANCHOR_HOST, injectControlId, OverlayAnchorHost } from 'irr-design-system/internal';

/**
 * Single-line text field with a label, optional prefix/suffix and error messages.
 * Bind it to Signal Forms with `[formField]`.
 * Renders a native `<input>`.
 */
@Component({
    selector: 'ids-text-input',
    imports: [IdsFormField],
    hostDirectives: [{ directive: IdentityGenerator, inputs: ['id'] }],
    providers: [{ provide: IDS_OVERLAY_ANCHOR_HOST, useExisting: IdsTextInput }],
    template: `
        <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
            <ng-content select="[idsPrefix]" ngProjectAs="[idsPrefix]" />
            <input
                [value]="value()"
                (input)="value.set($any($event.target).value)"
                (blur)="touch.emit()"
                [disabled]="disabled()"
                [readonly]="readonly()"
                [attr.aria-readonly]="readonly() ? 'true' : null"
                [required]="required()"
                [placeholder]="placeholder()"
                [attr.aria-invalid]="showError() ? 'true' : null"
                [attr.aria-describedby]="showError() ? errorsId() : null"
                type="text"
                class="ids-field-control ids-type-value"
                [id]="identifier()"
            />
            <ng-content select="[idsSuffix]" ngProjectAs="[idsSuffix]" />
            <ng-content select="ids-error" ngProjectAs="ids-error" />
        </ids-form-field>
    `,
    styleUrls: ['../styles/shared/ids-field-control.css', '../styles/shared/typography/ids-type-value.css', './text-input.css'],
})
export class IdsTextInput implements FormValueControl<string>, OverlayAnchorHost {
    /** Emitted on blur. Marks the field as touched when bound with `[formField]`. */
    public readonly touch = output();

    /** The entered text, for two-way binding with `[(value)]`. Managed by the form when bound with `[formField]`. */
    public readonly value = model<string>('');

    /** Text above the field, also its accessible name. */
    public readonly label = input.required<string>();

    /** Hides the label visually; it still names the field for assistive technology. */
    public readonly hideLabel = input<boolean>(false, { transform: booleanAttribute });

    /** Blocks editing and dims the field. Set by the form when bound with `[formField]`. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** Blocks editing but keeps the value readable, focusable and copyable. Set by the form when bound with `[formField]`. */
    public readonly readonly = input<boolean>(false, { transform: booleanAttribute });

    /** Marks the label with an asterisk. Set by the form when bound with `[formField]`. */
    public readonly required = input<boolean>(false, { transform: booleanAttribute });

    /** Hint shown while the value is empty. */
    public readonly placeholder = input<string>('');

    /** Shows the error state once `touched` is set. Set by the form when bound with `[formField]`. */
    public readonly invalid = input<boolean>(false, { transform: booleanAttribute });

    /** Allows `invalid` to show the error state. Set by the form when bound with `[formField]`. */
    public readonly touched = input<boolean>(false, { transform: booleanAttribute });

    protected readonly showError = computed(() => this.invalid() && this.touched() && !this.disabled() && !this.readonly());

    protected readonly identifier = injectControlId((id) => `ids-text-input-${id}`);

    protected readonly errorsId = computed(() => formFieldErrorsId(this.identifier()));

    private readonly formField = viewChild.required(IdsFormField);

    /** @internal */
    public readonly overlayAnchor = computed(() => this.formField().frame());
}
