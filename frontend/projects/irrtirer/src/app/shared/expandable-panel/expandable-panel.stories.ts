import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { ListItem } from '../list-item/list-item';
import { ExpandablePanel } from './expandable-panel';

type ExpandablePanelStoryProps = ExpandablePanel & {
    count: number;
};

const meta: Meta<ExpandablePanelStoryProps> = {
    title: 'Komponenty/Expandable Panel',
    component: ExpandablePanel,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [ListItem] })],
};

export default meta;
type Story = StoryObj<ExpandablePanelStoryProps>;

export const Default: Story = {
    args: {
        isOpen: true,
        count: 10,
    },
    render: (args) => ({
        props: args,
        template: `
            <app-expandable-panel class="panel" [isOpen]="isOpen">
                @for (item of [].constructor(${args.count}); track $index) {
                    <app-list-item>Item {{ $index + 1 }}</app-list-item>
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
