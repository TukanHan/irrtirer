import { Component, computed, input } from '@angular/core';

const MIN_PERCENT = 0;
const MAX_PERCENT = 100;

/**
 * Progress bar for a task that is running, with a known or an unknown length.
 * Implements the [ARIA progressbar role](https://www.w3.org/TR/wai-aria-1.2/#progressbar).
 */
@Component({
    selector: 'ids-progress',
    host: {
        role: 'progressbar',
        '[attr.aria-label]': 'ariaLabel()',
        '[attr.aria-valuenow]': 'percent()',
        '[attr.aria-valuemin]': 'percent() === null ? null : ' + MIN_PERCENT,
        '[attr.aria-valuemax]': 'percent() === null ? null : ' + MAX_PERCENT,
    },
    template: `<div class="ids-progress-bar" [style.width.%]="percent()"></div>`,
    styleUrl: './progress.css',
})
export class IdsProgress {
    /** How much of the task is done, from `0` to `100`. Without a value (or with `null`) the bar shows a task of unknown length. */
    public readonly value = input<number | null | undefined>();

    /** Accessible name of the progress bar. */
    public readonly ariaLabel = input.required<string>();

    protected readonly percent = computed(() => {
        const value = this.value();
        return value === undefined || value === null || Number.isNaN(value) ? null : Math.min(Math.max(value, MIN_PERCENT), MAX_PERCENT);
    });
}
