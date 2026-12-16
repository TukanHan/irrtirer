import { type Meta, type StoryObj } from '@storybook/angular';
import { elem } from 'storybook-doc/template-builder';
import { IdsProgress } from './progress';

type ProgressStoryArgs = IdsProgress & { indeterminate: boolean };

const meta: Meta<ProgressStoryArgs> = {
    title: 'Design System/Progress',
    component: IdsProgress,
    tags: ['autodocs'],
    argTypes: {
        indeterminate: {
            description: 'Shows the bar without a `value`, for a task of unknown length.',
            control: 'boolean',
            table: { category: 'playground' },
        },
        value: { control: { type: 'range', min: 0, max: 100, step: 1 }, if: { arg: 'indeterminate', truthy: false } },
    },
};

export default meta;
type Story = StoryObj<ProgressStoryArgs>;

export const Default: Story = {
    args: {
        indeterminate: false,
        value: 40,
        ariaLabel: 'Lorem ipsum',
    },
    render: (args) => ({
        props: args,
        template: elem('ids-progress')
            .withInput('value', args.indeterminate ? undefined : args.value, undefined)
            .withInput('ariaLabel', args.ariaLabel)
            .build(),
    }),
};
