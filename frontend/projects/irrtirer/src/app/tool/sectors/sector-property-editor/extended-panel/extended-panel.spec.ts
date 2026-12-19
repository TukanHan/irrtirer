import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ExtendedPanel } from './extended-panel';

describe('ExtendedPanel', () => {
    it('names the toggle button after the panel label', async () => {
        await render('<app-extended-panel label="Lorem">Ipsum</app-extended-panel>', { imports: [ExtendedPanel] });

        expect(screen.queryByRole('button', { name: 'Lorem' })).not.toBeNull();
    });

    it('starts expanded by default', async () => {
        await render('<app-extended-panel label="Lorem">Ipsum</app-extended-panel>', { imports: [ExtendedPanel] });

        expect(screen.getByRole('button', { name: 'Lorem' }).getAttribute('aria-expanded')).toBe('true');
    });

    it('starts collapsed when it should not be open', async () => {
        await render('<app-extended-panel label="Lorem" [shouldBeOpen]="false">Ipsum</app-extended-panel>', { imports: [ExtendedPanel] });

        expect(screen.getByRole('button', { name: 'Lorem' }).getAttribute('aria-expanded')).toBe('false');
    });

    it('collapses when the toggle button is clicked', async () => {
        const user = userEvent.setup();
        await render('<app-extended-panel label="Lorem">Ipsum</app-extended-panel>', { imports: [ExtendedPanel] });
        const button = screen.getByRole('button', { name: 'Lorem' });

        await user.click(button);

        expect(button.getAttribute('aria-expanded')).toBe('false');
    });
});
