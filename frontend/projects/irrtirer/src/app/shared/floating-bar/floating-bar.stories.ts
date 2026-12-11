import { componentWrapperDecorator, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { elem } from 'storybook-doc/template-builder';
import { FloatingBar } from './floating-bar';

type FloatingBarContent = 'Buttons' | 'Label';
type FloatingBarStoryArgs = FloatingBar & {
    content: FloatingBarContent;
    text: string;
};

const ICON_NAMES = ['zoom_in', 'zoom_out', 'crop'];

const meta: Meta<FloatingBarStoryArgs> = {
    title: 'Komponenty/Floating Bar',
    component: FloatingBar,
    tags: ['autodocs'],
    decorators: [
        moduleMetadata({ imports: [IdsFlatButton, IdsIcon] }),
        componentWrapperDecorator((story) => `<div class="bg-canvas p-6">${story}</div>`),
    ],
    parameters: {
        docs: { source: { excludeDecorators: true } },
    },
    argTypes: {
        content: {
            description: 'What the bar holds: icon buttons or a text label.',
            control: 'inline-radio',
            options: ['Buttons', 'Label'],
            table: { category: 'playground' },
        },
        text: {
            description: 'Projected text.',
            control: 'text',
            if: { arg: 'content', eq: 'Label' },
            table: { category: 'playground' },
        },
    },
};

export default meta;
type Story = StoryObj<FloatingBarStoryArgs>;

export const Default: Story = {
    args: {
        content: 'Buttons',
        text: '120%',
    },
    render: (args) => ({
        props: args,
        template: elem('app-floating-bar')
            .withContent(
                ...(args.content === 'Buttons'
                    ? ICON_NAMES.map((iconName) =>
                          elem('ids-flat-button').withInput('ariaLabel', 'Lorem ipsum').withContent(elem('ids-icon').withAttribute('name', iconName)),
                      )
                    : [elem('span').withClass('px-2 py-0.75 text-sm text-fg-muted tabular-nums').withContent(args.text)]),
            )
            .build(),
    }),
};
