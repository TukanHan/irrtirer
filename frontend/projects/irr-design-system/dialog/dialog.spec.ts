import { Component, inject, Provider, signal } from '@angular/core';
import { fireEvent, render, screen, waitFor } from '@testing-library/angular';
import userEvent, { UserEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IdsFlatButton } from 'irr-design-system/action';
import { IDS_LANGUAGE } from 'irr-design-system/i18n';
import { IdsDialog } from './dialog';
import { IdsDialogActions } from './dialog-actions/dialog-actions';
import { IdsDialogContent } from './dialog-content/dialog-content';
import { IdsDialogTitle } from './dialog-title/dialog-title';
import { IDS_DIALOG_DATA, IdsDialogRef } from './public-api';

@Component({
    imports: [IdsDialogTitle, IdsDialogContent, IdsDialogActions, IdsFlatButton],
    template: `
        <ids-dialog-title>Lorem</ids-dialog-title>
        <ids-dialog-content>{{ data }}</ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="dialogRef.close()">Nulla</ids-flat-button>
            <ids-flat-button (clicked)="dialogRef.close(true)">Vale</ids-flat-button>
        </ids-dialog-actions>
    `,
})
class TestDialog {
    protected readonly data = inject<string>(IDS_DIALOG_DATA);

    protected readonly dialogRef = inject<IdsDialogRef<boolean>>(IdsDialogRef);
}

@Component({
    template: `<button type="button" (click)="open()">Open</button>`,
})
class TestOpener {
    public readonly closed = vi.fn();

    private readonly dialog = inject(IdsDialog);

    protected open(): void {
        this.dialog.open<boolean, string>(TestDialog, { data: 'Ipsum dolor' }).closed.subscribe(this.closed);
    }
}

async function openDialog(providers: Provider[] = []): Promise<{ user: UserEvent; closed: TestOpener['closed'] }> {
    const user = userEvent.setup();
    const { fixture } = await render(TestOpener, { providers });

    await user.click(screen.getByRole('button', { name: 'Open' }));
    await screen.findByRole('dialog');
    return { user, closed: fixture.componentInstance.closed };
}

describe('IdsDialog', () => {
    it('opens a dialog named by its title', async () => {
        await openDialog();

        expect(screen.getByRole('dialog', { name: 'Lorem' })).toBeTruthy();
    });

    it('names the close button in the current language', async () => {
        const language = signal('en');
        await openDialog([{ provide: IDS_LANGUAGE, useValue: language }]);

        language.set('pl');

        expect(await screen.findByRole('button', { name: 'Zamknij' })).toBeTruthy();
    });

    it('passes data to the dialog', async () => {
        await openDialog();

        expect(screen.getByText('Ipsum dolor')).toBeTruthy();
    });

    it.each([
        { action: 'Vale', result: true },
        { action: 'Nulla', result: undefined },
        { action: 'Close', result: undefined },
    ])('closes with $result on $action', async ({ action, result }) => {
        const { user, closed } = await openDialog();

        await user.click(screen.getByRole('button', { name: action }));

        expect(closed).toHaveBeenCalledWith(result);
        await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    });

    it('closes on Escape and returns focus to the opener', async () => {
        const { closed } = await openDialog();

        fireEvent.keyDown(document.activeElement!, { key: 'Escape', keyCode: 27 });

        expect(closed).toHaveBeenCalledWith(undefined);
        await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Open' })));
    });
});
