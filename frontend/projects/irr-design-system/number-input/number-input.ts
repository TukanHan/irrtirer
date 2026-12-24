import { booleanAttribute, Component, computed, ElementRef, input, model, numberAttribute, output, viewChild } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { IdsFormField } from 'irr-design-system/form';
import { IdsIcon } from 'irr-design-system/icon';
import { formFieldErrorsId, IdentityGenerator, IDS_OVERLAY_ANCHOR_HOST, injectControlId, OverlayAnchorHost } from 'irr-design-system/internal';

type StepDirection = 1 | -1;

/**
 * Numeric field with a label, optional prefix/suffix and error messages.
 * Bind it to Signal Forms with `[formField]`.
 * Implements the [APG Spinbutton pattern](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/) on a native number input: the arrow keys step the value.
 * The step arrows are a pointer shortcut for the same action, hidden from assistive technology and skipped by `Tab`.
 */
@Component({
    selector: 'ids-number-input',
    imports: [IdsFormField, IdsIcon],
    hostDirectives: [{ directive: IdentityGenerator, inputs: ['id'] }],
    providers: [{ provide: IDS_OVERLAY_ANCHOR_HOST, useExisting: IdsNumberInput }],
    template: ` <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
        <ng-content select="[idsPrefix]" ngProjectAs="[idsPrefix]" />
        <input
            #control
            [value]="value()"
            (input)="onInput($event)"
            (blur)="touch.emit()"
            [disabled]="disabled()"
            [readonly]="readonly()"
            [attr.aria-readonly]="readonly() ? 'true' : null"
            [required]="required()"
            [placeholder]="placeholder()"
            [attr.min]="min()"
            [attr.max]="max()"
            [attr.step]="step()"
            [attr.aria-invalid]="showError() ? 'true' : null"
            [attr.aria-describedby]="showError() ? errorsId() : null"
            type="number"
            title=""
            class="ids-field-control ids-number-input-control ids-type-value"
            [id]="identifier()"
        />
        <ng-content select="[idsSuffix]" ngProjectAs="[idsSuffix]" />
        @if (!readonly()) {
            <span idsSuffix class="ids-number-input-stepper">
                <button
                    type="button"
                    class="ids-number-input-step"
                    tabindex="-1"
                    aria-hidden="true"
                    [disabled]="disabled() || atMax()"
                    (mousedown)="$event.preventDefault()"
                    (click)="stepBy(1)"
                >
                    <ids-icon name="keyboard_arrow_up" />
                </button>
                <button
                    type="button"
                    class="ids-number-input-step"
                    tabindex="-1"
                    aria-hidden="true"
                    [disabled]="disabled() || atMin()"
                    (mousedown)="$event.preventDefault()"
                    (click)="stepBy(-1)"
                >
                    <ids-icon name="keyboard_arrow_down" />
                </button>
            </span>
        }
        <ng-content select="ids-error" ngProjectAs="ids-error" />
    </ids-form-field>`,
    styleUrls: ['../styles/shared/ids-field-control.css', '../styles/shared/typography/ids-type-value.css', './number-input.css'],
})
export class IdsNumberInput implements FormValueControl<number | null>, OverlayAnchorHost {
    /** Emitted on blur. Marks the field as touched when bound with `[formField]`. */
    public readonly touch = output();

    /** The entered number, or `null` when the field is empty, for two-way binding with `[(value)]`. Managed by the form when bound with `[formField]`. */
    public readonly value = model<number | null>(null);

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

    /** Lowest value the arrows and arrow keys reach. Set by the form when bound with `[formField]`. */
    public readonly min = input<number | undefined>();

    /** Highest value the arrows and arrow keys reach. Set by the form when bound with `[formField]`. */
    public readonly max = input<number | undefined>();

    /** Amount one arrow or arrow key press changes the value by. */
    public readonly step = input<number, unknown>(1, { transform: numberAttribute });

    protected readonly showError = computed(() => this.invalid() && this.touched() && !this.disabled() && !this.readonly());

    protected readonly identifier = injectControlId((id) => `ids-number-input-${id}`);

    protected readonly errorsId = computed(() => formFieldErrorsId(this.identifier()));

    protected readonly atMin = computed(() => this.isBeyond(this.min(), -1));

    protected readonly atMax = computed(() => this.isBeyond(this.max(), 1));

    private readonly control = viewChild.required<ElementRef<HTMLInputElement>>('control');

    private readonly formField = viewChild.required(IdsFormField);

    /** @internal */
    public readonly overlayAnchor = computed(() => this.formField().frame());

    protected onInput(event: Event): void {
        this.value.set(readNumber(event.target as HTMLInputElement));
    }

    protected stepBy(direction: StepDirection): void {
        const input = this.control().nativeElement;
        if (direction === 1) {
            input.stepUp();
        } else {
            input.stepDown();
        }
        this.value.set(readNumber(input));
    }

    private isBeyond(limit: number | undefined, direction: StepDirection): boolean {
        const current = this.value();
        return limit !== undefined && current !== null && (direction === 1 ? current >= limit : current <= limit);
    }
}

function readNumber(input: HTMLInputElement): number | null {
    const number = input.valueAsNumber;
    return Number.isNaN(number) ? null : number;
}
