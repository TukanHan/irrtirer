import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, viewChild } from '@angular/core';

/**
 * Horizontal row of `ids-flat-link` links with one line of light under the current link, which slides when the user switches links.
 * Renders a native `<nav>` landmark.
 */
@Component({
    selector: 'ids-top-nav',
    template: `
        <nav #nav class="ids-top-nav" [attr.aria-label]="ariaLabel() || null">
            <ng-content />
            <span #indicator class="ids-top-nav-indicator" aria-hidden="true"></span>
        </nav>
    `,
    styleUrl: './top-nav.css',
})
export class IdsTopNav {
    /** Accessible name of the navigation landmark; needed when the page has more than one. */
    public readonly ariaLabel = input<string>('');

    private readonly nav = viewChild.required<ElementRef<HTMLElement>>('nav');

    private readonly indicator = viewChild.required<ElementRef<HTMLElement>>('indicator');

    private readonly destroyRef = inject(DestroyRef);

    private hasCurrent = false;

    constructor() {
        afterNextRender(() => this.trackCurrentLink());
    }

    private trackCurrentLink(): void {
        const nav = this.nav().nativeElement;
        this.placeIndicator(false);

        const currentObserver = new MutationObserver(() => this.placeIndicator(true));
        currentObserver.observe(nav, { subtree: true, attributeFilter: ['aria-current'] });

        const layoutObserver = new ResizeObserver(() => this.placeIndicator(false));
        layoutObserver.observe(nav);

        this.destroyRef.onDestroy(() => {
            currentObserver.disconnect();
            layoutObserver.disconnect();
        });
    }

    /** The indicator slides only when the user switches links; first render and layout changes snap it into place. */
    private placeIndicator(slide: boolean): void {
        const nav = this.nav().nativeElement;
        const indicator = this.indicator().nativeElement;
        const current = nav.querySelector<HTMLElement>('[aria-current]');
        const shouldSlide = slide && this.hasCurrent;
        this.hasCurrent = !!current;

        // Without a current link the indicator fades out where it stands.
        if (!current) {
            return;
        }

        const navBox = nav.getBoundingClientRect();
        const currentBox = current.getBoundingClientRect();

        if (!shouldSlide) {
            indicator.style.transitionProperty = 'opacity';
        }

        indicator.style.setProperty('--ids-top-nav-indicator-x', `${currentBox.left - navBox.left}px`);
        indicator.style.setProperty('--ids-top-nav-indicator-width', `${currentBox.width}px`);

        if (!shouldSlide) {
            // Commits the snapped position before the slide transition comes back.
            void indicator.offsetWidth;
            indicator.style.transitionProperty = '';
        }
    }
}
