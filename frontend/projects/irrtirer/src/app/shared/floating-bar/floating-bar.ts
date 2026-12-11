import { Component } from '@angular/core';

/** Pill-shaped surface floating above content (e.g. the canvas); the place of use positions it. */
@Component({
    selector: 'app-floating-bar',
    template: `<ng-content />`,
    host: {
        class: 'inline-flex min-h-10 items-center gap-1 rounded-full border border-floating-bar-line bg-floating-bar p-1 text-fg shadow-(--ids-shadow-floating)',
    },
})
export class FloatingBar {}
