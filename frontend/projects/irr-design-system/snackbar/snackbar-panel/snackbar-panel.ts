import { AnimationCallbackEvent, booleanAttribute, Component, computed, effect, ElementRef, input, output, signal, viewChild } from '@angular/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { injectIdsI18n } from 'irr-design-system/internal';
import { IDS_SNACKBAR_I18N } from '../snackbar-i18n/snackbar-i18n';

export type IdsSnackbarVariant = 'accent' | 'neutral' | 'danger';

const SHORT_MESSAGE = { length: 20, closeDelay: 3000 };
const LONG_MESSAGE = { length: 160, closeDelay: 10_000 };

const icons: Record<IdsSnackbarVariant, string> = {
    accent: 'check_circle',
    neutral: 'info',
    danger: 'error',
};

function getCloseDelay(message: string): number {
    const lengthRange = LONG_MESSAGE.length - SHORT_MESSAGE.length;
    const delayRange = LONG_MESSAGE.closeDelay - SHORT_MESSAGE.closeDelay;
    const progress = (message.length - SHORT_MESSAGE.length) / lengthRange;
    const clampedProgress = Math.min(Math.max(progress, 0), 1);
    return SHORT_MESSAGE.closeDelay + clampedProgress * delayRange;
}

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
            <ids-icon class="ids-snackbar-panel-icon ids-emphasis-icon" [name]="icon()" />
            <span class="ids-snackbar-panel-message" [attr.role]="role()">{{ message() }}</span>
            <ids-flat-button class="ids-snackbar-panel-close" [ariaLabel]="i18n().close" (clicked)="closed.emit()">
                <ids-icon name="close" />
            </ids-flat-button>
        </div>
    `,
    styleUrls: [
        '../../styles/shared/ids-floating-layer.css',
        '../../styles/shared/ids-emphasis-icon.css',
        '../../styles/shared/typography/ids-type-body.css',
        './snackbar-panel.css',
    ],
})
export class IdsSnackbarPanel {
    public readonly message = input.required<string>();

    public readonly variant = input.required<IdsSnackbarVariant>();

    public readonly persistent = input.required<boolean, unknown>({ transform: booleanAttribute });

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

            const timer = setTimeout(() => this.closed.emit(), getCloseDelay(this.message()));
            onCleanup(() => clearTimeout(timer));
        });
    }
}
