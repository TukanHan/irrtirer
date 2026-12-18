import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@analogjs/storybook-angular';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
    // The sidebar follows the order of these globs.
    stories: [
        '../src/*.mdx',
        '../../irr-design-system/standard/*.mdx',
        '../../irr-design-system/**/*.stories.ts',
        '../../irrtirer/src/**/*.stories.ts',
    ],
    storySorts: [(a, b) => (a.title === b.title ? Number(!!b.tags?.includes('pinned')) - Number(!!a.tags?.includes('pinned')) : 0)],
    addons: ['@storybook/addon-a11y', '@storybook/addon-docs', '@storybook/addon-themes', '@storybook/addon-vitest', 'storybook-addon-pseudo-states'],
    framework: {
        name: '@analogjs/storybook-angular',
        // Absolute, because the Vitest addon runs without the Angular builder that would resolve it.
        options: { tsconfig: fileURLToPath(new URL('./tsconfig.json', import.meta.url)), experimentalZoneless: true },
    },
    staticDirs: [{ from: '../../irrtirer/src/assets/i18n', to: 'assets/i18n' }],
    viteFinal: async (viteConfig) =>
        mergeConfig(viteConfig, {
            resolve: { tsconfigPaths: true },
            // Compodoc docs are matched to components by class name, which minification would rename.
            build: { rolldownOptions: { output: { keepNames: true } } },
        }),
};
export default config;
