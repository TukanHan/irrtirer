import { ElementRef, InjectionToken, Signal } from '@angular/core';

/** Gives library overlays the part of a component they attach to, when it is not the whole host (e.g. a form field's frame without its label and errors). */
export interface OverlayAnchorHost {
    overlayAnchor: Signal<ElementRef<HTMLElement>>;
}

export const IDS_OVERLAY_ANCHOR_HOST = new InjectionToken<OverlayAnchorHost>('IdsOverlayAnchorHost');
