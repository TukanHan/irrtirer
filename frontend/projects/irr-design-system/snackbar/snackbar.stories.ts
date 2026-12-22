import { Component, inject, input } from '@angular/core';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { expect, screen, waitFor } from 'storybook/test';
import { IdsFramedButton } from 'irr-design-system/action';
import { elem } from 'storybook-doc/template-builder';
import { IdsSnackbarVariant } from './public-api';
import { IdsSnackbar } from './snackbar';
import { IdsSnackbarPanel } from './snackbar-panel/snackbar-panel';

@Component({
    selector: 'ids-story-snackbar-opener',
    imports: [IdsFramedButton],
    template: `<ids-framed-button (clicked)="open()">Aldoria</ids-framed-button>`,
})
class StorySnackbarOpener {
    public readonly message = input.required<string>();

    public readonly variant = input.required<IdsSnackbarVariant>();

    public readonly persistent = input<boolean>();

    private readonly snackbar = inject(IdsSnackbar);

    protected open(): void {
        this.snackbar.open(this.message(), { variant: this.variant(), persistent: this.persistent() });
    }
}

const persistentOptions: Record<string, boolean | undefined> = {
    'by variant': undefined,
    true: true,
    false: false,
};

interface SnackbarStoryArgs {
    message: string;
    variant: IdsSnackbarVariant;
    persistent: string;
}

function buildUsage({ message, variant, persistent }: SnackbarStoryArgs): string {
    const options: string[] = [];
    if (variant !== 'neutral') {
        options.push(`variant: '${variant}'`);
    }
    if (persistent !== 'by variant') {
        options.push(`persistent: ${persistent}`);
    }

    const config = options.length ? `, { ${options.join(', ')} }` : '';
    return `inject(IdsSnackbar).open('${message}'${config});`;
}

const meta: Meta<SnackbarStoryArgs> = {
    title: 'Design System/Snackbar',
    tags: ['autodocs', 'archetype:floating-layer', 'archetype:status'],
    decorators: [moduleMetadata({ imports: [StorySnackbarOpener] })],
    argTypes: {
        message: {
            control: 'text',
            description: 'First argument of `open`.',
            table: { category: 'playground', type: { summary: 'string' } },
        },
        variant: {
            control: 'inline-radio',
            options: ['neutral', 'accent', 'danger'],
            description: '`accent` for key information such as a success, `neutral` for minor information, `danger` for failures.',
            table: { category: 'playground', type: { summary: 'IdsSnackbarVariant' }, defaultValue: { summary: 'neutral' } },
        },
        persistent: {
            control: 'inline-radio',
            options: Object.keys(persistentOptions),
            description: 'Keeps the message until the user closes it instead of closing it after a few seconds.',
            table: { category: 'playground', type: { summary: 'boolean' }, defaultValue: { summary: "variant === 'danger'" } },
        },
    },
};

export default meta;
type Story = StoryObj<SnackbarStoryArgs>;

export const Default: Story = {
    args: {
        message: 'Lorem ipsum dolor sit amet',
        variant: 'neutral',
        persistent: 'by variant',
    },
    parameters: {
        docs: {
            source: {
                language: 'ts',
                transform: (_code: string, { args }: { args: SnackbarStoryArgs }) => buildUsage(args),
            },
        },
    },
    render: (args) => ({
        props: { ...args, persistent: persistentOptions[args.persistent] },
        template: elem('ids-story-snackbar-opener')
            .withBinding('message', 'message')
            .withBinding('variant', 'variant')
            .withBinding('persistent', 'persistent')
            .build(),
    }),
    beforeEach: () => async () => {
        screen.queryByRole('button', { name: /Close|Zamknij/ })?.click();
        await waitFor(() => expect(screen.queryByRole('button', { name: /Close|Zamknij/ })).toBeNull());
    },
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Aldoria' }));
    },
};

export const States: Story = {
    decorators: [moduleMetadata({ imports: [IdsSnackbarPanel] })],
    parameters: {
        controls: { disable: true },
    },
    render: () => ({
        props: { variants: ['neutral', 'accent', 'danger'] },
        template: `
            <div style="display: flex; flex-wrap: wrap; gap: 1rem">
                @for (variant of variants; track variant) {
                    <ids-snackbar-panel [variant]="variant" [message]="variant" [persistent]="true" />
                }
            </div>
        `,
    }),
};
