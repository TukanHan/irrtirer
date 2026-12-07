import { AnimationCallbackEvent, Component, ElementRef, input, viewChild } from '@angular/core';
import { OverlaySide } from 'irr-design-system/internal';

@Component({
    selector: 'ids-tooltip-panel',
    host: { 
        '[attr.data-side]': 'side()',
        '(animate.leave)': 'leave($event)'
    },
    template: `
        <div
            #layer
            class="ids-floating-layer ids-tooltip-panel ids-type-caption"
            role="tooltip"
            animate.enter="ids-floating-layer-enter"
            [class]="panelClass()"
            [id]="panelId()"
            [attr.data-side]="side()"
        >
            {{ text() }}
        </div>
    `,
    styleUrls: ['../../styles/shared/ids-floating-layer.css', '../../styles/shared/typography/ids-type-caption.css', './tooltip-panel.css'],
})
export class IdsTooltipPanel {
    public readonly panelId = input.required<string>();

    public readonly text = input.required<string>();

    public readonly panelClass = input<string>();

    public readonly side = input<OverlaySide>();

    private readonly layer = viewChild.required<ElementRef<HTMLElement>>('layer');

    // Angular runs leave animations only on the removed root node, which is this host, not the layer inside it.
    protected leave(event: AnimationCallbackEvent): void {
        const layer = this.layer().nativeElement;
        layer.classList.add('ids-floating-layer-leave');
        const animations = layer.getAnimations().map((animation) => animation.finished);
        Promise.allSettled(animations).then(() => event.animationComplete());
    }
}
