import { CdkDrag, CdkDropList } from '@angular/cdk/drag-drop';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { elem } from 'storybook-doc/template-builder';
import { ListItem } from './list-item';

type ListItemStoryArgs = ListItem & {
    text: string;
    showActions: boolean;
    draggable: boolean;
};

const meta: Meta<ListItemStoryArgs> = {
    title: 'Irrtirer/Components/List Item',
    component: ListItem,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [CdkDropList, CdkDrag, IdsFlatButton, IdsIcon] })],
    argTypes: {
        text: {
            description: 'Projected text.',
            control: 'text',
            table: { category: 'playground' },
        },
        showActions: {
            description: 'Projects an icon button into the `actions` slot.',
            control: 'boolean',
            table: { category: 'playground' },
        },
        draggable: {
            description: 'Wraps the item in a `cdkDrag` element inside a `cdkDropList`.',
            control: 'boolean',
            table: { category: 'playground' },
        },
    },
};

export default meta;
type Story = StoryObj<ListItemStoryArgs>;

export const Default: Story = {
    args: {
        text: 'Lorem ipsum',
        showActions: false,
        draggable: false,
        selected: false,
    },
    render: (args) => {
        const actionButton = elem('ids-flat-button')
            .withAttribute('actions')
            .withClass('button-size-8', 'button-content-fg-muted')
            .withInput('ariaLabel', 'Lorem ipsum')
            .withContent(elem('ids-icon').withClass('icon-weight-400').withInput('name', 'more_vert'));

        const listItem = elem('app-list-item')
            .withInput('selected', args.selected, false)
            .withContent(args.text, args.showActions && actionButton);

        const draggableListItem = elem('div').withAttribute('cdkDropList').withContent(elem('div').withAttribute('cdkDrag').withContent(listItem));

        return {
            props: args,
            template: (args.draggable ? draggableListItem : listItem).build(),
        };
    },
};
