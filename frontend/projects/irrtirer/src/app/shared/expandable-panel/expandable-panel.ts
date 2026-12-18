import { Component, computed, ElementRef, input, viewChild } from '@angular/core';

/** Container that expands and collapses its projected content with a height animation; the duration grows with the content height. */
@Component({
    selector: 'app-expandable-panel',
    template: `<div #content class="content"><ng-content /></div>`,
    styleUrl: 'expandable-panel.scss',
    host: {
        '[class.open]': 'isOpen()',
        '[attr.inert]': 'isOpen() ? null : ""',
        '[style.--expand-duration]': 'expandDuration() + "ms"',
    },
})
export class ExpandablePanel {
    /** Expands the panel when `true`, collapses it when `false`. */
    public readonly isOpen = input.required<boolean>();

    private readonly content = viewChild<ElementRef<HTMLElement>>('content');

    protected readonly expandDuration = computed(() => {
        const height = this.content()?.nativeElement.scrollHeight ?? 0;
        const time = 150 + Math.sqrt(height) * 5;
        return this.isOpen() ? time : time * 0.66;
    });
}
