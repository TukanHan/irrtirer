import { afterRenderEffect, booleanAttribute, Directive, ElementRef, inject, input } from '@angular/core';

/** Scrolls the list to the element when the given condition becomes true, after the expandable panel around it has opened. */
@Directive({
    selector: '[appScrollIntoViewWhen]',
    host: { class: 'scroll-my-5' },
})
export class ScrollIntoViewWhen {
    public readonly isShown = input.required({ alias: 'appScrollIntoViewWhen', transform: booleanAttribute });

    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

    protected readonly scrollEffect = afterRenderEffect(() => {
        if (this.isShown()) {
            this.scrollWhenExpanded();
        }
    });

    private async scrollWhenExpanded(): Promise<void> {
        const element = this.host.nativeElement;
        const expandAnimations = element.closest('app-expandable-panel')?.getAnimations() ?? [];

        await Promise.allSettled(expandAnimations.map(({ finished }) => finished));
        element.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
}
