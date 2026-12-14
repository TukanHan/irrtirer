import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IDS_DIALOG_DATA, IdsDialogRef } from 'irr-design-system/dialog';
import { ProjectNameDialog, ProjectNameDialogData } from './project-name-dialog';

async function renderDialog(data: ProjectNameDialogData): Promise<ReturnType<typeof vi.fn>> {
    const close = vi.fn();
    await render(ProjectNameDialog, {
        providers: [provideTranslateService({}), { provide: IDS_DIALOG_DATA, useValue: data }, { provide: IdsDialogRef, useValue: { close } }],
    });
    return close;
}

describe('ProjectNameDialog', () => {
    it('prefills the name with the default one', async () => {
        await renderDialog({ defaultName: 'lorem_ipsum' });

        const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'tool.config.menu.fileName' });
        expect(input.value).toBe('lorem_ipsum');
    });

    it('closes without a result when cancelling', async () => {
        const close = await renderDialog({ defaultName: 'lorem_ipsum' });

        await userEvent.click(screen.getByRole('button', { name: 'common.cancel' }));

        expect(close).toHaveBeenCalledWith();
    });

    it('closes with the entered name when saving', async () => {
        const user = userEvent.setup();
        const close = await renderDialog({ defaultName: 'lorem_ipsum' });
        const input = screen.getByRole('textbox', { name: 'tool.config.menu.fileName' });

        await user.clear(input);
        await user.type(input, 'dolor');
        await user.click(screen.getByRole('button', { name: 'common.save' }));

        expect(close).toHaveBeenCalledWith('dolor');
    });

    it.each([{ name: '' }, { name: 'a<b' }, { name: 'CON' }])('disables save for the invalid name "$name"', async ({ name }) => {
        const user = userEvent.setup();
        await renderDialog({ defaultName: 'lorem_ipsum' });
        const input = screen.getByRole('textbox', { name: 'tool.config.menu.fileName' });

        await user.clear(input);
        if (name) {
            await user.type(input, name);
        }

        const save = screen.getByRole<HTMLButtonElement>('button', { name: 'common.save' });
        expect(save.disabled).toBe(true);
    });
});
