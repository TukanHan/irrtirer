import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

const themeProject = (theme: 'dark' | 'light') => ({
    extends: true as const,
    plugins: [storybookTest({ configDir: fileURLToPath(new URL('.storybook', import.meta.url)), initialGlobals: { theme } })],
    test: {
        name: theme,
        provide: { theme },
        // Only the library is checked; app stories are out of scope.
        exclude: ['**/node_modules/**', '../irrtirer/**'],
        browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' as const }],
        },
        setupFiles: [fileURLToPath(new URL('.storybook/vitest.setup.ts', import.meta.url))],
    },
});

export default defineConfig({
    // Stories live in sibling projects, so the root has to be the workspace.
    root: fileURLToPath(new URL('../..', import.meta.url)),
    test: {
        projects: [themeProject('dark'), themeProject('light')],
    },
});
