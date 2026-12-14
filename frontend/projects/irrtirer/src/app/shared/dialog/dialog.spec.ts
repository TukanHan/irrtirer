import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IDS_DIALOG_DATA, IdsDialogRef } from 'irr-design-system/dialog';
import { Dialog } from './dialog';
import { DialogData } from './dialog-data.interface';

async function renderDialog(data: DialogData): Promise<ReturnType<typeof vi.fn>> {
    const close = vi.fn();
    await render(Dialog, {
        providers: [provideTranslateService({}), { provide: IDS_DIALOG_DATA, useValue: data }, { provide: IdsDialogRef, useValue: { close } }],
    });
    return close;
}

describe('Dialog', () => {
    it('shows the title and message', async () => {
        await renderDialog({ title: 'Lorem', message: 'Ipsum dolor' });

        expect(screen.getByRole('heading', { name: 'Lorem' })).toBeTruthy();
        expect(screen.getByText('Ipsum dolor')).toBeTruthy();
    });

    it('closes without a result when declining', async () => {
        const close = await renderDialog({ title: 'Lorem', message: 'Ipsum' });

        await userEvent.click(screen.getByRole('button', { name: 'common.no' }));

        expect(close).toHaveBeenCalledWith();
    });

    it('closes with true when confirming', async () => {
        const close = await renderDialog({ title: 'Lorem', message: 'Ipsum' });

        await userEvent.click(screen.getByRole('button', { name: 'common.yes' }));

        expect(close).toHaveBeenCalledWith(true);
    });

    it('uses custom labels when given', async () => {
        await renderDialog({ title: 'Lorem', message: 'Ipsum', noCustomLabel: 'Nulla', yesCustomLabel: 'Vale' });

        expect(screen.getByRole('button', { name: 'Nulla' })).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Vale' })).toBeTruthy();
    });
});
