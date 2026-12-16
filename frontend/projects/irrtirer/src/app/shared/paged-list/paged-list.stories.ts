import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { lorem } from 'storybook-doc/lorem';
import { elem } from 'storybook-doc/template-builder';
import { ListItem } from '../list-item/list-item';
import { PagedList } from './paged-list';

const meta: Meta<PagedList<string>> = {
    title: 'Komponenty/Paged List',
    component: PagedList,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [ListItem, IdsFlatButton, IdsIcon] })],
};

export default meta;
type Story = StoryObj<PagedList<string>>;

export const Default: Story = {
    args: {
        items: Array.from({ length: 20 }, () => lorem(2, 5)),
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
            props: args,
            template: elem('app-paged-list').withBinding('items', 'items').withInput('pageSize', args.pageSize, 50).withContent(itemTemplate).build(),
        };
    },
};
