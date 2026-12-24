import { Meta, StoryObj } from '@storybook/angular';

const meta: Meta = {
    title: 'Irrtirer/Styles/Typography',
    tags: ['autodocs'],
    parameters: { docs: { description: { component: 'Typography classes that keep text formatting consistent across the app.' } } },
    globals: { locale: 'pl' },
};

export default meta;

export const HeadingHero: StoryObj = {
    render: () => ({
        template: `<span class="heading-hero">Lorem ipsum</span>`,
    }),
    parameters: { controls: { disable: true } },
};

export const Brand: StoryObj = {
    render: () => ({
        template: `<span class="brand">Lorem ipsum</span>`,
    }),
    parameters: { controls: { disable: true } },
};

export const PanelTitle: StoryObj = {
    render: () => ({
        template: `<span class="panel-title">Lorem ipsum</span>`,
    }),
    parameters: { controls: { disable: true } },
};

export const GroupTitle: StoryObj = {
    render: () => ({
        template: `<span class="group-title">Lorem ipsum</span>`,
    }),
    parameters: { controls: { disable: true } },
};

export const BlockLabel: StoryObj = {
    render: () => ({
        template: `<span class="block-label">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`,
    }),
    parameters: { controls: { disable: true } },
};

export const BlockLabelSm: StoryObj = {
    render: () => ({
        template: `<span class="block-label-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`,
    }),
    parameters: { controls: { disable: true } },
};

export const FieldLabel: StoryObj = {
    render: () => ({
        template: `<span class="field-label">Lorem ipsum</span>`,
    }),
    parameters: { controls: { disable: true } },
};

export const Caption: StoryObj = {
    render: () => ({
        template: `<span class="caption">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`,
    }),
    parameters: { controls: { disable: true } },
};

export const CaptionStrong: StoryObj = {
    render: () => ({
        template: `<span class="caption-strong">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`,
    }),
    parameters: { controls: { disable: true } },
};

export const Readout: StoryObj = {
    render: () => ({
        template: `<span class="readout">1.23 x 4.56</span>`,
    }),
    parameters: { controls: { disable: true } },
};

export const EmptyState: StoryObj = {
    render: () => ({
        template: `<span class="empty-state">Lorem ipsum</span>`,
    }),
    parameters: { controls: { disable: true } },
};
