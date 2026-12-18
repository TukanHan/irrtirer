import { Component, inject, input } from '@angular/core';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { IdsFramedButton } from 'irr-design-system/action';
import { IdsDialog } from 'irr-design-system/dialog';
import { lorem } from 'storybook-doc/lorem';
import { Dialog } from './dialog';
import { DialogData } from './dialog-data.interface';

@Component({
    selector: 'app-dialog-host',
    imports: [IdsFramedButton],
    template: ` <ids-framed-button (clicked)="openDialog()"> Lorem ipsum </ids-framed-button> `,
})
class DialogHostComponent {
    public readonly dialogData = input.required<DialogData>();

    private readonly dialog = inject(IdsDialog);

    public openDialog(): void {
        this.dialog.open(Dialog, { data: this.dialogData() });
    }
}

const meta: Meta<DialogData> = {
    title: 'Irrtirer/Components/Dialog',
    component: Dialog,
    tags: ['autodocs'],
    decorators: [
        moduleMetadata({
            imports: [DialogHostComponent],
        }),
    ],
    argTypes: {
        title: { description: 'Heading of the dialog.', control: 'text', table: { category: 'inputs' } },
        message: { description: 'Body text of the dialog.', control: 'text', table: { category: 'inputs' } },
        noCustomLabel: {
            description: 'Label of the cancel button; the translated "no" when empty.',
            control: 'text',
            table: { category: 'inputs' },
        },
        yesCustomLabel: {
            description: 'Label of the confirm button; the translated "yes" when empty.',
            control: 'text',
            table: { category: 'inputs' },
        },
    },
};

export default meta;
type Story = StoryObj<DialogData>;

export const Default: Story = {
    args: {
        title: lorem(2, 5),
        message: lorem(10, 20),
        noCustomLabel: '',
        yesCustomLabel: '',
    },
    render: (args) => {
        const dialogData: DialogData = {
            title: args.title,
            message: args.message,
            noCustomLabel: args.noCustomLabel || undefined,
            yesCustomLabel: args.yesCustomLabel || undefined,
        };
        return {
            props: { dialogData },
            template: `<app-dialog-host [dialogData]="dialogData" />`,
        };
    },
};
