import { Provider, computed, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IDS_LANGUAGE } from 'irr-design-system/i18n';

export function provideIdsLanguage(): Provider {
    return {
        provide: IDS_LANGUAGE,
        useFactory: () => {
            const lang = inject(TranslateService).currentLang;
            return computed(() => lang() ?? 'pl');
        },
    };
}
