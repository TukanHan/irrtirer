import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { lorem } from 'storybook-doc/lorem';
import { elem } from 'storybook-doc/template-builder';
import { ListItem } from '../list-item/list-item';
import { PagedList } from './paged-list';

const MAX_ITEMS = 50;
const ITEMS = Array.from({ length: MAX_ITEMS }, () => lorem(2, 5));

type PagedListStoryArgs = PagedList<string> & {
    itemCount: number;
};

const meta: Meta<PagedListStoryArgs> = {
    title: 'Irrtirer/Components/Paged List',
    component: PagedList,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [ListItem, IdsFlatButton, IdsIcon] })],
    argTypes: {
        itemCount: {
            description: 'Number of items passed to `items`.',
            control: { type: 'range', min: 0, max: MAX_ITEMS },
            table: { category: 'playground' },
        },
        items: { control: false },
    },
};

export default meta;
type Story = StoryObj<PagedListStoryArgs>;

export const Default: Story = {
    args: {
        itemCount: 20,
        pageSize: 5,
    },
    render: (args) => {
        const label = elem('span').withClass('block-label-sm').withContent('{{ item }}');

        const actionButton = elem('ids-flat-button')
            .withAttribute('actions')
            .withClass('button-size-8', 'button-content-fg-muted')
            .withInput('ariaLabel', 'Lorem ipsum')
            .withContent(elem('ids-icon').withClass('icon-weight-400').withInput('name', 'more_vert'));

        const itemTemplate = elem('ng-template')
            .withAttribute('#element')
            .withAttribute('let-item')
            .withContent(elem('app-list-item').withContent(label, actionButton));

        return {
            props: { ...args, items: ITEMS.slice(0, args.itemCount) },
            template: elem('app-paged-list').withBinding('items', 'items').withInput('pageSize', args.pageSize, 50).withContent(itemTemplate).build(),
        };
    },
};
