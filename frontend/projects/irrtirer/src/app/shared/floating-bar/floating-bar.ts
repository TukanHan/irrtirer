import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';

/** Pill-shaped surface floating above content (e.g. the canvas); the place of use positions it. Animates its width when the content changes. */
@Component({
    selector: 'app-floating-bar',
    template: `<div #content class="content"><ng-content /></div>`,
    styleUrl: './floating-bar.scss',
})
export class FloatingBar {
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly destroyRef = inject(DestroyRef);
    private readonly contentWrapper = viewChild.required<ElementRef<HTMLElement>>('content');
    private lastWidth = 0;

    constructor() {
        afterNextRender(() => this.animateWidthChanges());
    }

    private animateWidthChanges(): void {
        const observer = new ResizeObserver(([entry]) => this.onContentResize(entry.borderBoxSize[0].inlineSize));
        observer.observe(this.contentWrapper().nativeElement);
        this.destroyRef.onDestroy(() => observer.disconnect());
    }

    private onContentResize(width: number): void {
        if (this.lastWidth && width && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const styles = getComputedStyle(this.host.nativeElement);
            this.host.nativeElement.animate(
                { width: [`${this.lastWidth}px`, `${width}px`] },
                {
                    duration: parseFloat(styles.getPropertyValue('--ids-duration-base')),
                    easing: styles.getPropertyValue('--ids-easing-standard'),
                },
            );
        }
        this.lastWidth = width;
    }
}
