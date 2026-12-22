import { Component, inject } from '@angular/core';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { action } from 'storybook/actions';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import { IdsFlatButton, IdsFramedButton } from 'irr-design-system/action';
import { lorem } from 'storybook-doc/lorem';
import { IdsDialog } from './dialog';
import { IdsDialogActions } from './dialog-actions/dialog-actions';
import { IdsDialogContent } from './dialog-content/dialog-content';
import { IdsDialogTitle } from './dialog-title/dialog-title';
import { IdsDialogRef } from './public-api';

const dialogTemplate = `
        <ids-dialog-title>${lorem(2, 5)}</ids-dialog-title>
        <ids-dialog-content>${lorem(10, 20)}</ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="dialogRef.close()">Nulla</ids-flat-button>
            <ids-flat-button (clicked)="dialogRef.close(true)">Vale</ids-flat-button>
        </ids-dialog-actions>
    `;

@Component({
    selector: 'ids-story-dialog',
    imports: [IdsDialogTitle, IdsDialogContent, IdsDialogActions, IdsFlatButton],
    template: dialogTemplate,
})
class StoryDialog {
    protected readonly dialogRef = inject<IdsDialogRef<boolean>>(IdsDialogRef);
}

@Component({
    selector: 'ids-story-dialog-opener',
    imports: [IdsFramedButton],
    template: `<ids-framed-button (clicked)="open()">Aldoria</ids-framed-button>`,
})
class StoryDialogOpener {
    private readonly dialog = inject(IdsDialog);

    protected open(): void {
        this.dialog.open<boolean>(StoryDialog).closed.subscribe(action('closed'));
    }
}

const meta: Meta = {
    title: 'Design System/Dialog',
    subcomponents: { IdsDialogTitle, IdsDialogContent, IdsDialogActions },
    tags: ['autodocs', 'archetype:floating-layer'],
    decorators: [moduleMetadata({ imports: [StoryDialogOpener] })],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
    parameters: {
        docs: {
            source: {
                language: 'ts',
                code: `@Component({
    imports: [IdsDialogTitle, IdsDialogContent, IdsDialogActions, IdsFlatButton],
    template: \`${dialogTemplate}\`,
})
class MyDialog {
    protected readonly dialogRef = inject<IdsDialogRef<boolean>>(IdsDialogRef);
}

inject(IdsDialog).open<boolean>(MyDialog).closed.subscribe((confirmed) => ...);`,
            },
        },
    },
    render: () => ({ template: '<ids-story-dialog-opener />' }),
    beforeEach: () => async () => {
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    },
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Aldoria' }));
    },
};
