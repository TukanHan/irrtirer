import { Component, computed, ElementRef, inject, input } from '@angular/core';

/** Container that expands and collapses its projected content with a height animation; the duration grows with the content height. */
@Component({
    selector: 'app-expandable-panel',
    template: `<ng-content />`,
    styleUrl: 'expandable-panel.scss',
    host: {
        '[class.open]': 'isOpen()',
        '[style.--expand-duration]': 'expandDuration() + "ms"',
    },
})
export class ExpandablePanel {
    /** Expands the panel when `true`, collapses it when `false`. */
    public readonly isOpen = input.required<boolean>();

    private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

    protected readonly expandDuration = computed(() => {
        const height = this.elementRef.nativeElement.scrollHeight;
        const time = 150 + Math.sqrt(height) * 5;
        return this.isOpen() ? time : time * 0.66;
    });
}
