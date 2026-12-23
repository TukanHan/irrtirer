import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsTooltip } from 'irr-design-system/tooltip';

/**
 * Error message of a form input; projected into it and shown below the field while the input shows its errors.
 * Stays on one line: a message that does not fit is truncated with an ellipsis and an icon shows the full text in a tooltip.
 */
@Component({
    selector: 'ids-error',
    imports: [IdsIcon, IdsTooltip],
    template: `
        <span #text class="ids-error-text"><ng-content /></span>
        @if (truncated()) {
            <span class="ids-error-more ids-focus-ring" role="img" tabindex="0" [attr.aria-label]="fullText()" [idsTooltip]="fullText()">
                <ids-icon name="info" />
            </span>
        }
    `,
    styleUrls: ['../../styles/shared/typography/ids-type-caption.css', '../../styles/shared/ids-focus-ring.css', './error.css'],
    host: { class: 'ids-type-caption', 'data-variant': 'danger' },
})
export class IdsError {
    protected readonly truncated = signal(false);
    protected readonly fullText = signal('');

    private readonly text = viewChild.required<ElementRef<HTMLElement>>('text');
    private readonly destroyRef = inject(DestroyRef);

    constructor() {
        afterNextRender(() => this.observeText());
    }

    private observeText(): void {
        const element = this.text().nativeElement;
        const update = (): void => {
            this.fullText.set(element.textContent.trim());
            this.truncated.set(element.scrollWidth > element.clientWidth);
        };

        const resizeObserver = new ResizeObserver(update);
        const mutationObserver = new MutationObserver(update);
        resizeObserver.observe(element);
        mutationObserver.observe(element, { childList: true, characterData: true, subtree: true });
        this.destroyRef.onDestroy(() => {
            resizeObserver.disconnect();
            mutationObserver.disconnect();
        });
        update();
    }
}
