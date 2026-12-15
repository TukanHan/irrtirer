import { AnimationCallbackEvent, Component, computed, effect, ElementRef, input, output, signal, viewChild } from '@angular/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { injectIdsI18n } from 'irr-design-system/internal';
import { IDS_SNACKBAR_I18N } from '../snackbar-i18n/snackbar-i18n';

export type IdsSnackbarVariant = 'accent' | 'neutral' | 'danger';

const AUTO_CLOSE_DELAY = 4000;

const icons: Record<IdsSnackbarVariant, string> = {
    accent: 'check_circle',
    neutral: 'info',
    danger: 'error',
};

@Component({
    selector: 'ids-snackbar-panel',
    imports: [IdsFlatButton, IdsIcon],
    host: {
        '[attr.data-variant]': 'variant()',
        '(mouseenter)': 'hovered.set(true)',
        '(mouseleave)': 'hovered.set(false)',
        '(focusin)': 'focused.set(true)',
        '(focusout)': 'focused.set(false)',
        '(keydown.escape)': 'closed.emit()',
        '(animate.leave)': 'leave($event)',
    },
    template: `
        <div #layer class="ids-floating-layer ids-snackbar-panel ids-type-body" data-side="top" animate.enter="ids-floating-layer-enter">
            <ids-icon class="ids-snackbar-panel-icon" [name]="icon()" />
            <span class="ids-snackbar-panel-message" [attr.role]="role()">{{ message() }}</span>
            <ids-flat-button class="ids-snackbar-panel-close" [ariaLabel]="i18n().close" (clicked)="closed.emit()">
                <ids-icon name="close" />
            </ids-flat-button>
        </div>
    `,
    styleUrls: ['../../styles/shared/ids-floating-layer.css', '../../styles/shared/typography/ids-type-body.css', './snackbar-panel.css'],
})
export class IdsSnackbarPanel {
    public readonly message = input.required<string>();

    public readonly variant = input.required<IdsSnackbarVariant>();

    public readonly persistent = input.required<boolean>();

    public readonly closed = output<void>();

    protected readonly i18n = injectIdsI18n(IDS_SNACKBAR_I18N);

    protected readonly icon = computed(() => icons[this.variant()]);

    protected readonly role = computed(() => (this.variant() === 'danger' ? 'alert' : 'status'));

    protected readonly hovered = signal(false);

    protected readonly focused = signal(false);

    private readonly layer = viewChild.required<ElementRef<HTMLElement>>('layer');

    constructor() {
        this.closeAfterDelay();
    }

    protected leave(event: AnimationCallbackEvent): void {
        const layer = this.layer().nativeElement;
        layer.classList.add('ids-floating-layer-leave');
        const animations = layer.getAnimations().map((animation) => animation.finished);
        Promise.allSettled(animations).then(() => event.animationComplete());
    }

    private closeAfterDelay(): void {
        effect((onCleanup) => {
            const staysOpen = this.persistent() || this.hovered() || this.focused();
            if (staysOpen) {
                return;
            }

            const timer = setTimeout(() => this.closed.emit(), AUTO_CLOSE_DELAY);
            onCleanup(() => clearTimeout(timer));
        });
    }
}
