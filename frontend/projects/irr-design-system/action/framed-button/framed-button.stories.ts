import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { pseudoStates, StateMatrix } from 'storybook-doc/state-matrix';
import { elem } from 'storybook-doc/template-builder';
import { IdsFramedButton } from './framed-button';

type IdsFramedButtonArgs = IdsFramedButton & { text: string; hostDisplay: 'flex' | 'block' };

const meta: Meta<IdsFramedButtonArgs> = {
    title: 'Design System/Action/Framed Button',
    component: IdsFramedButton,
    tags: ['autodocs', 'archetype:action'],
    argTypes: {
        text: { description: 'Projected text.', control: 'text', table: { category: 'playground' } },
        hostDisplay: {
            description: '`flex` places the button in a horizontally resizable flex container to show how it stretches.',
            control: 'inline-radio',
            options: ['block', 'flex'],
            table: { category: 'playground' },
        },
        expanded: { control: 'boolean' },
        pressed: { control: 'boolean' },
        clicked: { control: false },
    },
};

export default meta;
type Story = StoryObj<IdsFramedButtonArgs>;

export const Default: Story = {
    args: {
        text: 'Lorem ipsum',
        ariaLabel: '',
        disabled: false,
        variant: 'neutral',
        type: 'button',
        expanded: undefined,
        pressed: undefined,
        hostDisplay: 'block',
    },
    render: (args) => {
        const button = elem('ids-framed-button')
            .withInput('ariaLabel', args.ariaLabel, '')
            .withInput('variant', args.variant, 'neutral')
            .withInput('type', args.type, 'button')
            .withInput('disabled', args.disabled)
            .when(args.expanded !== undefined, (builder) => builder.withBinding('expanded', String(args.expanded)))
            .when(args.pressed !== undefined, (builder) => builder.withBinding('pressed', String(args.pressed)))
            .withOutput('clicked')
            .withContent(args.text);
        const root = args.hostDisplay === 'flex' ? elem('div').withClass('resizable-container').withContent(button) : button;

        return {
            props: args,
            template: root.build(),
            styles: [
                `
                .resizable-container {
                    display: flex;
                    box-sizing: border-box;
                    padding: 12px;
                    overflow: auto;
                    resize: horizontal;
                    align-items: flex-start;
                    border: 2px dashed #7777;

                    > * {
                        flex: 1 1 auto;
                    }
                }
            `,
            ],
        };
    },
};

export const States: Story = {
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('button'),
        a11y: {
            config: {
                rules: [
                    { id: 'label-content-name-mismatch', enabled: false },
                    { id: 'color-contrast', selector: 'ids-framed-button[data-variant="neutral"] *' },
                ],
            },
        },
    },
    render: () => ({
        props: {
            sections: [{ name: 'neutral' }, { name: 'danger' }, { name: 'accent' }],
            states: ['rest', 'hover', 'focus-visible', 'active', 'disabled'],
        },
        template: `
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <ids-framed-button [variant]="section.name" [disabled]="state === 'disabled'">{{ state }}</ids-framed-button>
                </ng-template>
            </sb-state-matrix>
        `,
    }),
};
