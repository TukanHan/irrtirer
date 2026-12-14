import { ElementRef, InjectionToken, Signal } from '@angular/core';
import { Clickable } from './clickable';

/** An item an `ids-menu` moves focus through and closes on. */
export interface MenuItem extends Clickable {
    nativeControl: Signal<ElementRef<HTMLButtonElement>>;
}

export const IDS_MENU_ITEM = new InjectionToken<MenuItem>('IdsMenuItem');
