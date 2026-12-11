import { Component, input } from '@angular/core';
import { Size } from '../../core/models/math/size.interface';
import { SizeDisplayPipe } from '../../core/pipes/size-display.pipe';
import { FloatingBar } from '../../shared/floating-bar/floating-bar';

@Component({
    selector: 'app-viewport-size',
    imports: [SizeDisplayPipe, FloatingBar],
    template: `
        <app-floating-bar>
            <span class="px-3 text-fg-muted">{{ size() | sizeDisplay }}</span>
        </app-floating-bar>
    `,
})
export class ViewportSize {
    public readonly size = input.required<Size>();
}
