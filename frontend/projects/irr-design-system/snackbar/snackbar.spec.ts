import { Component, inject } from '@angular/core';
import { fireEvent, render, screen, waitFor } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { IdsSnackbar } from './snackbar';

@Component({ template: '' })
class TestHost {
    public readonly snackbar = inject(IdsSnackbar);
}

async function renderSnackbar(): Promise<IdsSnackbar> {
    const { fixture } = await render(TestHost);
    return fixture.componentInstance.snackbar;
}

describe('IdsSnackbar', () => {
    it.each([
        { variant: undefined, role: 'status' },
        { variant: 'accent' as const, role: 'status' },
        { variant: 'danger' as const, role: 'alert' },
    ])('announces a message of variant $variant as $role', async ({ variant, role }) => {
        const snackbar = await renderSnackbar();

        snackbar.open('Lorem ipsum', { variant });

        expect((await screen.findByRole(role)).textContent).toBe('Lorem ipsum');
    });

    it('replaces the current message', async () => {
        const snackbar = await renderSnackbar();
        snackbar.open('Lorem');
        await screen.findByText('Lorem');

        snackbar.open('Ipsum');

        expect(await screen.findByText('Ipsum')).toBeTruthy();
        await waitFor(() => expect(screen.queryByText('Lorem')).toBeNull());
    });

    it('closes with the close button', async () => {
        const user = userEvent.setup();
        const snackbar = await renderSnackbar();
        snackbar.open('Lorem', { variant: 'danger' });

        await user.click(await screen.findByRole('button', { name: 'Close' }));

        await waitFor(() => expect(screen.queryByText('Lorem')).toBeNull());
    });

    it('closes on Escape when focus is inside', async () => {
        const user = userEvent.setup();
        const snackbar = await renderSnackbar();
        snackbar.open('Lorem', { variant: 'danger' });
        await screen.findByText('Lorem');

        await user.tab();
        await user.keyboard('{Escape}');

        await waitFor(() => expect(screen.queryByText('Lorem')).toBeNull());
    });

    describe('closing by itself', () => {
        beforeEach(() => {
            vi.useFakeTimers({ shouldAdvanceTime: true });
        });

        afterEach(() => {
            vi.useRealTimers();
        });

        it.each([
            { variant: 'neutral' as const, persistent: undefined },
            { variant: 'accent' as const, persistent: undefined },
            { variant: 'danger' as const, persistent: false },
        ])('closes $variant with persistent $persistent after a delay', async ({ variant, persistent }) => {
            const snackbar = await renderSnackbar();
            snackbar.open('Lorem', { variant, persistent });
            await screen.findByText('Lorem');

            await vi.advanceTimersByTimeAsync(5000);

            await waitFor(() => expect(screen.queryByText('Lorem')).toBeNull());
        });

        it.each([
            { variant: 'danger' as const, persistent: undefined },
            { variant: 'accent' as const, persistent: true },
        ])('keeps $variant with persistent $persistent open', async ({ variant, persistent }) => {
            const snackbar = await renderSnackbar();
            snackbar.open('Lorem', { variant, persistent });
            await screen.findByText('Lorem');

            await vi.advanceTimersByTimeAsync(60_000);

            expect(screen.queryByText('Lorem')).toBeTruthy();
        });

        it('stays open while its close button is focused', async () => {
            const snackbar = await renderSnackbar();
            snackbar.open('Lorem');
            const closeButton = await screen.findByRole('button', { name: 'Close' });

            fireEvent.focusIn(closeButton);
            await vi.advanceTimersByTimeAsync(60_000);

            expect(screen.queryByText('Lorem')).toBeTruthy();
        });
    });
});
