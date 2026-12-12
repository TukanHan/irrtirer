import { InjectionToken, Signal } from '@angular/core';
import type { IdsOption } from './option';

export interface OptionParent {
    activeOption: Signal<IdsOption | null>;
    selectOption(option: IdsOption): void;
}

export const IDS_OPTION_PARENT = new InjectionToken<OptionParent>('IdsOptionParent');
