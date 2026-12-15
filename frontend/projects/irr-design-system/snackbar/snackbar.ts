import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { inject, Service } from '@angular/core';
import { IdsSnackbarPanel, IdsSnackbarVariant } from './snackbar-panel/snackbar-panel';

export interface IdsSnackbarConfig {
    /** `accent` for key information such as a success, `neutral` (default) for minor information, `danger` for failures. */
    variant?: IdsSnackbarVariant;
    /** Keeps the message until the user closes it instead of closing it after a few seconds. Defaults to `true` for `danger`, `false` otherwise. */
    persistent?: boolean;
}

/**
 * Shows a short message at the bottom of the window without taking focus. One message is visible at a time; a new one replaces it.
 * It closes by itself after a few seconds or, when `persistent`, stays until the user closes it.
 * Implements the [APG Alert pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/); only `danger` interrupts a screen reader.
 */
@Service()
export class IdsSnackbar {
    private readonly overlay = inject(Overlay);

    private overlayRef: OverlayRef | undefined;

    /** Shows `message` in place of the current one. */
    public open(message: string, config?: IdsSnackbarConfig): void {
        const variant = config?.variant ?? 'neutral';
        const persistent = config?.persistent ?? variant === 'danger';

        this.overlayRef?.detach();

        const overlayRef = this.createOverlay();
        const panel = overlayRef.attach(new ComponentPortal(IdsSnackbarPanel));
        panel.setInput('message', message);
        panel.setInput('variant', variant);
        panel.setInput('persistent', persistent);
        panel.instance.closed.subscribe(() => overlayRef.detach());

        this.overlayRef = overlayRef;
    }

    private createOverlay(): OverlayRef {
        const bottomCenter = this.overlay.position().global().centerHorizontally().bottom('var(--ids-space-xl)');
        return this.overlay.create({ positionStrategy: bottomCenter });
    }
}
