import { AnimationCallbackEvent, Component, ElementRef, input, viewChild } from '@angular/core';
import { OverlaySide } from 'irr-design-system/internal';
import { IdsTooltipPanel } from '../tooltip-panel/tooltip-panel';

@Component({
    selector: 'ids-tooltip-container',
    imports: [IdsTooltipPanel],
    host: {
        '[attr.data-side]': 'side()',
        '(animate.leave)': 'leave($event)',
    },
    template: `
        <ids-tooltip-panel
            role="tooltip"
            animate.enter="ids-floating-layer-enter"
            [class]="panelClass()"
            [id]="panelId()"
            [attr.data-side]="side()"
            [text]="text()"
        />
    `,
    styleUrl: './tooltip-container.css',
})
export class IdsTooltipContainer {
    public readonly panelId = input.required<string>();

    public readonly text = input.required<string>();

    public readonly panelClass = input<string>();

    public readonly side = input<OverlaySide>();

    private readonly panel = viewChild.required<IdsTooltipPanel, ElementRef<HTMLElement>>(IdsTooltipPanel, { read: ElementRef });

    protected leave(event: AnimationCallbackEvent): void {
        const panel = this.panel().nativeElement;
        panel.classList.add('ids-floating-layer-leave');
        const animations = panel.getAnimations().map((animation) => animation.finished);
        Promise.allSettled(animations).then(() => event.animationComplete());
    }
}
