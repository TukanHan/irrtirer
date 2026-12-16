import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { lorem } from 'storybook-doc/lorem';
import { ListItem } from '../list-item/list-item';
import { ExpandablePanel } from './expandable-panel';

const ITEMS = Array.from({ length: 30 }, () => lorem(2, 5));

type ExpandablePanelStoryProps = ExpandablePanel & {
    count: number;
};

const meta: Meta<ExpandablePanelStoryProps> = {
    title: 'Komponenty/Expandable Panel',
    component: ExpandablePanel,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [ListItem] })],
    argTypes: {
        count: {
            description: 'Number of items in the panel.',
            control: { type: 'range', min: 0, max: ITEMS.length },
            table: { category: 'playground' },
        },
    },
};

export default meta;
type Story = StoryObj<ExpandablePanelStoryProps>;

export const Default: Story = {
    args: {
        isOpen: true,
        count: 10,
    },
    render: (args) => ({
        props: { ...args, items: ITEMS.slice(0, args.count) },
        template: `
            <app-expandable-panel class="panel" [isOpen]="isOpen">
                @for (item of items; track $index) {
                    <app-list-item>{{ item }}</app-list-item>
                }
            </app-expandable-panel>
        `,
        styles: [
            `
            .panel {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
        `,
        ],
    }),
};
