import { Signal, computed, inject } from '@angular/core';
import { IDS_LANGUAGE, IdsI18n, IdsI18nOverrides } from 'irr-design-system/i18n';

export function injectIdsI18n<T>(i18n: IdsI18n<T>): Signal<T> {
    const language = inject(IDS_LANGUAGE);
    const dictionaries: IdsI18nOverrides<T>[] = [i18n.builtIn, ...(inject(i18n.overrides, { optional: true }) ?? [])];

    return computed(() => {
        const lang = language();
        const [baseLang] = lang.split('-');
        const fromWeakestToStrongest = ['en', baseLang, lang];
        const texts = {};

        for (const code of fromWeakestToStrongest) {
            for (const dictionary of dictionaries) {
                Object.assign(texts, withoutUndefined(dictionary[code]));
            }
        }

        return texts as T;
    });
}

function withoutUndefined(phrases: object = {}): object {
    const defined = Object.entries(phrases).filter(([, text]) => text !== undefined);

    return Object.fromEntries(defined);
}
