import { provideHttpClient } from '@angular/common/http';
import { inject, provideAppInitializer } from '@angular/core';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { setCompodocJson } from '@storybook/addon-docs/angular';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { applicationConfig, Preview } from '@storybook/angular';
import type { IndexEntry, Parameters } from 'storybook/internal/types';
import { provideIdsLanguage } from '../../irrtirer/src/app/core/i18n/provide-ids-language';
import docJson from '../documentation.json';
import { StorybookLanguageSync } from './storybook-language-sync';
import '../../irrtirer/src/styles.scss';
import './theme-backgrounds.css';

setCompodocJson(docJson);

type SortableParameters = Parameters & { options: { storySort: (a: IndexEntry, b: IndexEntry) => number } };

let CURRENT_LANG = 'pl';

const preview: Preview = {
    parameters: {
        options: {
            storySort: (a, b) => (a.title === b.title ? Number(!!b.tags?.includes('pinned')) - Number(!!a.tags?.includes('pinned')) : 0),
        },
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
            codePanel: true,
            toc: { headingSelector: 'h2, h3' },
        },
        backgrounds: {
            options: {
                gray0: { name: 'gray-0', value: '#ffffff' },
                gray10: { name: 'gray-10', value: '#e6e6e6' },
                gray20: { name: 'gray-20', value: '#cccccc' },
                gray30: { name: 'gray-30', value: '#b3b3b3' },
                gray46: { name: 'gray-46', value: '#898989' },
                gray60: { name: 'gray-60', value: '#666666' },
                gray75: { name: 'gray-75', value: '#3f3f3f' },
                gray80: { name: 'gray-80', value: '#333333' },
                gray84: { name: 'gray-84', value: '#292929' },
                gray87: { name: 'gray-87', value: '#212121' },
                gray92: { name: 'gray-92', value: '#141414' },
                gray100: { name: 'gray-100', value: '#000000' },
            },
        },
    } satisfies SortableParameters,
    globalTypes: {
        locale: {
            description: 'App language',
            defaultValue: 'pl',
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
