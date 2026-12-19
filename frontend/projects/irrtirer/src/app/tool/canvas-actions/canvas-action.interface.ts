import { Signal } from '@angular/core';

export type ActionVisibility = 'enabled' | 'disabled' | 'hidden';

export interface CanvasAction {
    visibility: Signal<ActionVisibility>;
    pressed?: Signal<boolean>;
    onClick: () => void;
    iconName: string;
    tooltipKey: string;
}
