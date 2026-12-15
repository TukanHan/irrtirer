import { beforeAll, expect, inject, vi } from 'vitest';

beforeAll(waitForIconFont);

// The theme background applies to the canvas class, which only the Storybook preview page sets.
document.body.classList.add('sb-show-main');
document.documentElement.dataset['theme'] = inject('theme');

async function waitForIconFont(): Promise<void> {
    await vi.waitFor(
        async () => {
            const loadedFonts = await document.fonts.load('24px "Material Symbols Outlined"', 'close');
            expect(loadedFonts).not.toHaveLength(0);
        },
        { timeout: 5000 },
    );
}

declare module 'vitest' {
    interface ProvidedContext {
        theme: 'dark' | 'light';
    }
}
