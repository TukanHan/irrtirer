import { type Meta, type StoryObj } from '@storybook/angular';
import { elem } from 'storybook-doc/template-builder';
import { ListItem } from './list-item';

type ListItemStoryArgs = ListItem & {
    text: string;
};

const meta: Meta<ListItemStoryArgs> = {
    title: 'Komponenty/List Item',
    component: ListItem,
    tags: ['autodocs'],
    argTypes: {
        text: {
            description: 'Projected text.',
            control: 'text',
            table: { category: 'playground' },
        },
    },
};

export default meta;
type Story = StoryObj<ListItemStoryArgs>;

export const Default: Story = {
    args: {
        text: 'Lorem ipsum',
        selected: false,
    },
    render: (args) => ({
        props: args,
        template: elem('app-list-item').withInput('selected', args.selected, false).withContent(args.text).build(),
    }),
};
