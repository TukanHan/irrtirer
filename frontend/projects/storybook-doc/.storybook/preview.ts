import { provideHttpClient } from '@angular/common/http';
import { inject, provideAppInitializer } from '@angular/core';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { setCompodocJson } from '@storybook/addon-docs/angular';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { applicationConfig, Preview } from '@storybook/angular';
import { provideIdsLanguage } from '../../irrtirer/src/app/core/i18n/provide-ids-language';
import docJson from '../documentation.json';
import { DocsPage } from '../src/docs-page/public-api';
import { StorybookLanguageSync } from './storybook-language-sync';
import '../../irrtirer/src/styles.css';
import './canvas.css';
import './theme-backgrounds.css';

setCompodocJson(docJson);

let CURRENT_LANG = 'pl';

const preview: Preview = {
    parameters: {
        a11y: {
            test: 'error',
            // Gives random results on icon-only buttons: the ligature text of the icon counts as visible text.
            config: { rules: [{ id: 'label-content-name-mismatch', enabled: false }] },
        },
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        docs: {
            page: DocsPage,
            codePanel: true,
            toc: { headingSelector: 'h2, h3' },
        },
        backgrounds: {
            options: {
                panel: { name: 'Panel', value: 'var(--sb-color-panel)' },
                surface: { name: 'Surface', value: 'var(--color-surface)' },
                canvas: { name: 'Canvas', value: 'var(--color-canvas)' },
                modal: { name: 'Modal', value: 'var(--ids-color-surface-modal)' },
            },
        },
    },
    initialGlobals: {
        locale: 'pl',
    },
    globalTypes: {
        locale: {
            description: 'App language',
            toolbar: {
                icon: 'globe',
                items: [
                    { value: 'en', right: '🇬🇧', title: 'English' },
                    { value: 'pl', right: '🇵🇱', title: 'Polski' },
                ],
            },
        },
    },
    decorators: [
        withThemeByDataAttribute({
            themes: {
                light: 'light',
                dark: 'dark',
            },
            defaultTheme: 'dark',
            attributeName: 'data-theme',
        }),
        applicationConfig({
            providers: [
                provideHttpClient(),
                provideTranslateService({
                    loader: provideTranslateHttpLoader({
                        prefix: './assets/i18n/',
                        suffix: '.json',
                    }),
                    fallbackLang: 'pl',
                    lang: 'pl',
                }),
                provideIdsLanguage(),
                StorybookLanguageSync,
                provideAppInitializer(() => {
                    inject(StorybookLanguageSync);
                    const event = new CustomEvent('language-changed', { detail: { lang: CURRENT_LANG } });
                    window.dispatchEvent(event);
                }),
            ],
        }),
        (storyFn, context) => {
            CURRENT_LANG = context.globals['locale'];

            const event = new CustomEvent('language-changed', { detail: { lang: CURRENT_LANG } });
            window.dispatchEvent(event);

            return storyFn();
        },
    ],
};

export default preview;
