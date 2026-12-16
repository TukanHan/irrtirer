import { Component, computed, input } from '@angular/core';

const MIN_RATIO = 0;
const MAX_RATIO = 1;
const PERCENT_SCALE = 100;

/**
 * Progress bar for a task that is running, with a known or an unknown length.
 * Implements the [ARIA progressbar role](https://www.w3.org/TR/wai-aria-1.2/#progressbar).
 */
@Component({
    selector: 'ids-progress',
    host: {
        role: 'progressbar',
        '[attr.aria-label]': 'ariaLabel()',
        '[attr.aria-valuenow]': 'valueNow()',
        '[attr.aria-valuemin]': 'valueNow() === null ? null : 0',
        '[attr.aria-valuemax]': 'valueNow() === null ? null : ' + PERCENT_SCALE,
    },
    template: `<div class="ids-progress-bar" [style.width.%]="percent()"></div>`,
    styleUrl: './progress.css',
})
export class IdsProgress {
    /** How much of the task is done, from `0` to `1`. Without a value (or with `null`) the bar shows a task of unknown length. */
    public readonly value = input<number | null | undefined>();

    /** Accessible name of the progress bar. */
    public readonly ariaLabel = input.required<string>();

    protected readonly percent = computed(() => {
        const value = this.value();
        if (value === undefined || value === null || Number.isNaN(value)) {
            return null;
        }
        return Math.min(Math.max(value, MIN_RATIO), MAX_RATIO) * PERCENT_SCALE;
    });

    protected readonly valueNow = computed(() => {
        const percent = this.percent();
        return percent === null ? null : Math.round(percent);
    });
}
