import { setProjectAnnotations } from '@analogjs/storybook-angular/testing';
import * as a11yAnnotations from '@storybook/addon-a11y/preview';
import { beforeAll, inject } from 'vitest';
import previewAnnotations from './preview';

const project = setProjectAnnotations([a11yAnnotations, previewAnnotations, { initialGlobals: { theme: inject('theme') } }]);

beforeAll(project.beforeAll);
beforeAll(() => document.fonts.load('24px "Material Symbols Outlined"', 'close'));

// The theme background applies to the canvas class, which only the Storybook preview page sets.
document.body.classList.add('sb-show-main');
document.documentElement.dataset['theme'] = inject('theme');

declare module 'vitest' {
    interface ProvidedContext {
        theme: 'dark' | 'light';
    }
}
