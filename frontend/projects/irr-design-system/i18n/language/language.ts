import { InjectionToken, LOCALE_ID, Signal, inject, signal } from '@angular/core';

/** Current UI language (e.g. `en`, `pl`) that picks the components' own texts. Defaults to the language of `LOCALE_ID`. */
export const IDS_LANGUAGE = new InjectionToken<Signal<string>>('IdsLanguage', {
    providedIn: 'root',
    factory: () => signal(inject(LOCALE_ID).split('-')[0]).asReadonly(),
});
