import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { ListItem } from '../list-item/list-item';
import { ScrollableList } from './scrollable-list';

const meta: Meta<ScrollableList<string>> = {
    title: 'Komponenty/Scrollable List',
    component: ScrollableList,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [ListItem] })],
};

export default meta;
type Story = StoryObj<ScrollableList<string>>;

export const Default: Story = {
    args: {
        items: Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`),
        pageSize: 5,
    },
    render: (args) => ({
        props: args,
        template: `
            <app-scrollable-list [items]="items" [pageSize]="pageSize">
                <ng-template #element let-item>
                    <app-list-item>{{ item }}</app-list-item>
                </ng-template>
            </app-scrollable-list>
        `,
    }),
};
