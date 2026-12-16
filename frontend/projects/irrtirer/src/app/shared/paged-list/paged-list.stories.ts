import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { ListItem } from '../list-item/list-item';
import { PagedList } from './paged-list';

const meta: Meta<PagedList<string>> = {
    title: 'Komponenty/Paged List',
    component: PagedList,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [ListItem] })],
};

export default meta;
type Story = StoryObj<PagedList<string>>;

export const Default: Story = {
    args: {
        items: Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`),
        pageSize: 5,
    },
    render: (args) => ({
        props: args,
        template: `
            <app-paged-list [items]="items" [pageSize]="pageSize">
                <ng-template #element let-item>
                    <app-list-item>{{ item }}</app-list-item>
                </ng-template>
            </app-paged-list>
        `,
    }),
};
