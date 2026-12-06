import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { IdsMenuSeparator } from './menu-separator';

describe('IdsMenuSeparator', () => {
    it('renders a separator outside the tab sequence', async () => {
        await render('<ids-menu-separator />', { imports: [IdsMenuSeparator] });

        expect(screen.getByRole('separator').hasAttribute('tabindex')).toBe(false);
    });
});
