import { booleanAttribute, Component, computed, input, model, output } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { IdentityGenerator, injectControlId } from 'irr-design-system/internal';

const NATIVE_MIN = 0;
const NATIVE_MAX = 100;

/**
 * Slider for picking a number from a range, with a label above.
 * Bind it to Signal Forms with `[formField]`.
 * Renders a native `<input type="range">`.
 */
@Component({
    selector: 'ids-slider',
    hostDirectives: [{ directive: IdentityGenerator, inputs: ['id'] }],
    host: { '[attr.data-hide-label]': "hideLabel() ? '' : null" },
    template: `
        <label class="ids-slider-head ids-type-field-label" [for]="identifier()">
            <span class="ids-slider-label ids-hideable-label">{{ label() }}</span>
            @if (showValue()) {
                <span class="ids-slider-value" aria-hidden="true">{{ value() }}</span>
            }
        </label>
        <div class="ids-slider-body" [style.--ids-slider-progress]="progress()">
            <input
                type="range"
                class="ids-slider-control ids-thumb"
                [id]="identifier()"
                [min]="range().min"
                [max]="range().max"
                [step]="step() ?? 'any'"
                [value]="value()"
                [disabled]="disabled()"
                [attr.aria-readonly]="readonly() ? 'true' : null"
                (input)="onInput($event)"
                (blur)="touch.emit()"
            />
            @if (showTicks()) {
                <div class="ids-slider-ticks" aria-hidden="true">
                    @for (position of ticks(); track $index) {
                        <span
                            class="ids-slider-tick"
                            [style.--ids-slider-tick-position]="position"
                            [attr.data-filled]="$index < currentTick() ? '' : null"
                            [style.visibility]="$index === currentTick() ? 'hidden' : null"
                        ></span>
                    }
                </div>
            }
            <span class="ids-slider-focus-ring ids-focus-ring" aria-hidden="true"></span>
        </div>
    `,
    styleUrls: [
        '../styles/shared/typography/ids-type-field-label.css',
        '../styles/shared/ids-hideable-label.css',
        '../styles/shared/ids-focus-ring.css',
        '../styles/shared/ids-thumb.css',
        './slider.css',
    ],
})
export class IdsSlider implements FormValueControl<number> {
    /** Emitted on blur. Marks the slider as touched when bound with `[formField]`. */
    public readonly touch = output();

    /** The selected number, for two-way binding with `[(value)]`. Managed by the form when bound with `[formField]`. */
    public readonly value = model<number>(0);

    /** Text above the slider, also its accessible name. */
    public readonly label = input.required<string>();

    /** Hides the label visually; it still names the slider for assistive technology. */
    public readonly hideLabel = input<boolean>(false, { transform: booleanAttribute });

    /** Blocks interaction and dims the slider. Set by the form when bound with `[formField]`. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** Blocks changing the value but keeps it readable and focusable. Set by the form when bound with `[formField]`. */
    public readonly readonly = input<boolean>(false, { transform: booleanAttribute });

    /** Value at the start of the track; `0` when not set. Set by the form when bound with `[formField]`. */
    public readonly min = input<number | undefined>();

    /** Value at the end of the track; `100` when not set. Set by the form when bound with `[formField]`. */
    public readonly max = input<number | undefined>();

    /** Distance between the values the slider stops at; when not set, it stops anywhere in the range. */
    public readonly step = input<number | undefined>();

    /** Shows the current value next to the label. */
    public readonly showValue = input<boolean>(false, { transform: booleanAttribute });

    /** Shows a mark on the track at every step. */
    public readonly showTicks = input<boolean>(false, { transform: booleanAttribute });

    protected readonly identifier = injectControlId((id) => `ids-slider-${id}`);

    protected readonly range = computed(() => ({ min: this.min() ?? NATIVE_MIN, max: this.max() ?? NATIVE_MAX }));

    protected readonly progress = computed(() => {
        const { min, max } = this.range();
        const ratio = max > min ? (this.value() - min) / (max - min) : 0;
        return Math.min(Math.max(ratio, 0), 1);
    });

    protected readonly ticks = computed(() => {
        const { min, max } = this.range();
        const step = this.step() ?? 0;
        const count = step > 0 && max > min ? Math.floor((max - min) / step) + 1 : 0;
        return Array.from({ length: count }, (_, index) => (index * step) / (max - min));
    });

    protected readonly currentTick = computed(() => Math.round((this.value() - this.range().min) / (this.step() ?? 0)));

    protected onInput(event: Event): void {
        const slider = event.target as HTMLInputElement;
        if (this.readonly()) {
            slider.valueAsNumber = this.value();
            return;
        }

        this.value.set(slider.valueAsNumber);
    }
}
