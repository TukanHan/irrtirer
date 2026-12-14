import { Signal, computed, inject } from '@angular/core';
import { IDS_LANGUAGE, IdsI18n, IdsI18nOverrides } from 'irr-design-system/i18n';

export function injectIdsI18n<T>(i18n: IdsI18n<T>): Signal<T> {
    const language = inject(IDS_LANGUAGE);
    const dictionaries: IdsI18nOverrides<T>[] = [i18n.builtIn, ...(inject(i18n.overrides, { optional: true }) ?? [])];

    return computed(() => {
        const lang = language();
        return Object.assign({}, ...dictionaries.map((d) => d['en']), ...dictionaries.map((d) => d[lang])) as T;
    });
}
