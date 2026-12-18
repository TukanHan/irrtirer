import { signal } from '@angular/core';
import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';

const meta: Meta = {
    title: 'Irrtirer/Styles/Chevron',
    decorators: [
        moduleMetadata({
            imports: [IdsIcon, IdsFlatButton],
        }),
    ],
    tags: ['autodocs'],
    parameters: {
        backgrounds: { disable: true },
        docs: {
            description: {
                component:
                    'Rotates an arrow icon by 180 degrees to signal expanding or collapsing. Put the `chevron` class on an `ids-icon` and add `closed` while the content is collapsed.',
            },
        },
    },
    globals: { theme: 'light', locale: 'pl' },
};

export default meta;

export const Example: StoryObj = {
    render: () => ({
        props: { isOpen: signal(true) },
        template: `
            <div class="flex flex-row items-center gap-4">
                <ids-flat-button ariaLabel="Lorem ipsum" (clicked)="isOpen.update(v => !v)">
                    <ids-icon class="chevron" name="keyboard_arrow_up" [class.closed]="!isOpen()" />
                </ids-flat-button>
            </div>
        `,
    }),
};
