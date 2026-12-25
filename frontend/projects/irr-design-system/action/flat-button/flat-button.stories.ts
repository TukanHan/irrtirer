import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { IdsIcon } from 'irr-design-system/icon';
import { cssPropertyArgTypes } from 'storybook-doc/css-properties';
import { pseudoStates, StateMatrix } from 'storybook-doc/state-matrix';
import { elem } from 'storybook-doc/template-builder';
import { IdsFlatButton } from './flat-button';

type FlatButtonLayout = 'Icon' | 'Text' | 'Icon & Text';
type IdsFlatButtonStoryArgs = IdsFlatButton & {
    layout: FlatButtonLayout;
    iconName: string;
    text: string;
    '--ids-flat-button-content-color': string;
    '--ids-flat-button-fill': string;
    '--ids-flat-button-radius': string;
    '--ids-flat-button-size': string;
};

const meta: Meta<IdsFlatButtonStoryArgs> = {
    title: 'Design System/Action/Flat Button',
    component: IdsFlatButton,
    tags: ['autodocs', 'archetype:action'],
    decorators: [
        moduleMetadata({
            imports: [IdsIcon],
        }),
    ],
    argTypes: {
        layout: {
            description: 'What the button content holds: an icon, text, or both.',
            control: 'inline-radio',
            options: ['Icon', 'Text', 'Icon & Text'],
            table: { category: 'playground' },
        },
        iconName: {
            description: 'Material Symbols name of the projected `ids-icon`.',
            control: 'text',
            if: { arg: 'layout', neq: 'Text' },
            table: { category: 'playground' },
        },
        text: {
            description: 'Projected text.',
            control: 'text',
            if: { arg: 'layout', neq: 'Icon' },
            table: { category: 'playground' },
        },
        expanded: { control: 'boolean' },
        pressed: { control: 'boolean' },
        clicked: { control: false },
        ...cssPropertyArgTypes({
            '--ids-flat-button-content-color': {
                description: 'Color of the content (text, icon) at rest; the danger text color by default in the `danger` variant.',
                syntax: '<color>',
                defaultValue: 'var(--ids-color-text-secondary)',
            },
            '--ids-flat-button-fill': {
                description: 'Background of the button at rest.',
                syntax: '<color>',
                defaultValue: 'transparent',
            },
            '--ids-flat-button-radius': {
                description: 'Corner radius of the button.',
                syntax: '<length>',
                defaultValue: 'var(--ids-radius-full)',
            },
            '--ids-flat-button-size': {
                description: 'Height of the button; an icon-only button is as wide as it is tall.',
                syntax: '<length>',
                defaultValue: 'var(--ids-size-control)',
            },
        }),
    },
};

export default meta;
type Story = StoryObj<IdsFlatButtonStoryArgs>;

export const Default: Story = {
    args: {
        layout: 'Icon',
        iconName: 'edit',
        text: 'Lorem',
        ariaLabel: 'Lorem ipsum',
        disabled: false,
        variant: 'neutral',
        type: 'button',
        expanded: undefined,
        pressed: undefined,
        '--ids-flat-button-content-color': '',
        '--ids-flat-button-fill': '',
        '--ids-flat-button-radius': '',
        '--ids-flat-button-size': '',
    },
    render: (args) => ({
        props: args,
        template: elem('ids-flat-button')
            .withStyle('--ids-flat-button-content-color', args['--ids-flat-button-content-color'])
            .withStyle('--ids-flat-button-fill', args['--ids-flat-button-fill'])
            .withStyle('--ids-flat-button-radius', args['--ids-flat-button-radius'])
            .withStyle('--ids-flat-button-size', args['--ids-flat-button-size'])
            .withInput('ariaLabel', args.ariaLabel, '')
            .withInput('variant', args.variant, 'neutral')
            .withInput('type', args.type, 'button')
            .withInput('disabled', args.disabled)
            .when(args.expanded !== undefined, (builder) => builder.withBinding('expanded', String(args.expanded)))
            .when(args.pressed !== undefined, (builder) => builder.withBinding('pressed', String(args.pressed)))
            .withOutput('clicked')
            .withContent(args.layout !== 'Text' && elem('ids-icon').withAttribute('name', args.iconName), args.layout !== 'Icon' && args.text)
            .build(),
    }),
};

export const States: Story = {
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('button'),
    },
    render: () => ({
        props: {
            sections: [{ name: 'icon' }, { name: 'text' }, { name: 'icon & text' }, { name: 'danger' }],
            states: ['rest', 'hover', 'focus-visible', 'active', 'disabled'],
        },
        template: `
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <ids-flat-button
                        [variant]="section.name === 'danger' ? 'danger' : 'neutral'"
                        [ariaLabel]="section.name === 'icon' ? state : ''"
                        [disabled]="state === 'disabled'"
                    >
                        @if (section.name !== 'text') {
                            <ids-icon name="edit" />
                        }
                        @if (section.name !== 'icon') {
                            {{ state }}
                        }
                    </ids-flat-button>
                </ng-template>
            </sb-state-matrix>
        `,
    }),
};
