import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IdsDialogRef } from 'irr-design-system/dialog';
import { SnapshotOptionsDialog } from './snapshot-options-dialog';

async function renderDialog(): Promise<ReturnType<typeof vi.fn>> {
    const close = vi.fn();
    await render(SnapshotOptionsDialog, {
        providers: [provideTranslateService({}), { provide: IdsDialogRef, useValue: { close } }],
    });
    return close;
}

describe('SnapshotOptionsDialog', () => {
    it('closes without a result when cancelling', async () => {
        const close = await renderDialog();

        await userEvent.click(screen.getByRole('button', { name: 'common.cancel' }));

        expect(close).toHaveBeenCalledWith();
    });

    it('closes with the default options when saving', async () => {
        const close = await renderDialog();

        await userEvent.click(screen.getByRole('button', { name: 'common.save' }));

        expect(close).toHaveBeenCalledWith({ scaleFactor: 2, transparentBackground: true });
    });

    it('closes with the changed options when saving', async () => {
        const user = userEvent.setup();
        const close = await renderDialog();

        await user.click(screen.getByRole('checkbox', { name: 'tool.snapshotDialog.transparentBackgroundLabel' }));
        await user.click(screen.getByRole('button', { name: 'common.save' }));

        expect(close).toHaveBeenCalledWith({ scaleFactor: 2, transparentBackground: false });
    });
});
