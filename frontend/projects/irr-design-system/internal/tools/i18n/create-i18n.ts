import { InjectionToken } from '@angular/core';
import { IdsI18n, IdsI18nOverrides } from 'irr-design-system/i18n';

export function createIdsI18n<T>(builtIn: { en: T; pl: NoInfer<T> }): IdsI18n<T> {
    return { builtIn, overrides: new InjectionToken<IdsI18nOverrides<T>[]>('IdsI18nOverrides') };
}
