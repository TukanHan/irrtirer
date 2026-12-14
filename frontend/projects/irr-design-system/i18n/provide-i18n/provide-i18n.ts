import { EnvironmentProviders, InjectionToken, makeEnvironmentProviders } from '@angular/core';

/** Phrases per language; any language or phrase may be missing. */
export type IdsI18nOverrides<T> = Partial<Record<string, Partial<T>>>;

/** Own texts of a component family, e.g. `IDS_DIALOG_I18N`. */
export interface IdsI18n<T> {
    readonly builtIn: { readonly en: T; readonly pl: T };
    readonly overrides: InjectionToken<IdsI18nOverrides<T>[]>;
}

/** Adds languages to a component family's texts or overrides its phrases. Register it in the app config: a lower injector replaces these overrides, it does not extend them. */
export function provideIdsI18n<T>(i18n: IdsI18n<T>, overrides: IdsI18nOverrides<T>): EnvironmentProviders {
    return makeEnvironmentProviders([{ provide: i18n.overrides, useValue: overrides, multi: true }]);
}
