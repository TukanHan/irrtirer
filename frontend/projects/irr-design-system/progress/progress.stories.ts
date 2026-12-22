import { type Meta, type StoryObj } from '@storybook/angular';
import { cssPropertyArgTypes } from 'storybook-doc/css-properties';
import { elem } from 'storybook-doc/template-builder';
import { IdsProgress } from './progress';

type ProgressStoryArgs = IdsProgress & { indeterminate: boolean; '--ids-progress-height': string };

const meta: Meta<ProgressStoryArgs> = {
    title: 'Design System/Progress',
    component: IdsProgress,
    tags: ['autodocs', 'archetype:status'],
    argTypes: {
        indeterminate: {
            description: 'Shows the bar without a `value`, for a task of unknown length.',
            control: 'boolean',
            table: { category: 'playground' },
        },
        value: { control: { type: 'range', min: 0, max: 1, step: 0.01 }, if: { arg: 'indeterminate', truthy: false } },
        ...cssPropertyArgTypes({
            '--ids-progress-height': {
                description: 'Thickness of the bar.',
                syntax: '<length>',
                defaultValue: '0.1875rem',
            },
        }),
    },
};

export default meta;
type Story = StoryObj<ProgressStoryArgs>;

export const Default: Story = {
    args: {
        indeterminate: false,
        value: 0.4,
        ariaLabel: 'Lorem ipsum',
        '--ids-progress-height': '',
    },
    render: (args) => ({
        props: args,
        template: elem('ids-progress')
            .withInput('value', args.indeterminate ? undefined : args.value, undefined)
            .withInput('ariaLabel', args.ariaLabel)
            .withStyle('--ids-progress-height', args['--ids-progress-height'])
            .build(),
    }),
};
