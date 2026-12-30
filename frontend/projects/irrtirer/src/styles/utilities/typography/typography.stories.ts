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
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Large headline that fills an otherwise empty page.' } },
    },
};

export const Brand: StoryObj = {
    render: () => ({
        template: `<span class="brand">Lorem ipsum</span>`,
    }),
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Name of the app in the top bar.' } },
    },
};

export const PanelTitle: StoryObj = {
    render: () => ({
        template: `<span class="panel-title">Lorem ipsum</span>`,
    }),
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Title of a view in the editor panel.' } },
    },
};

export const GroupTitle: StoryObj = {
    render: () => ({
        template: `<span class="group-title">Lorem ipsum</span>`,
    }),
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Title of a group of fields or options inside a panel.' } },
    },
};

export const ItemLabel: StoryObj = {
    render: () => ({
        template: `<span class="item-label">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`,
    }),
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Text of a list item.' } },
    },
};

export const FieldLabel: StoryObj = {
    render: () => ({
        template: `<span class="field-label">Lorem ipsum</span>`,
    }),
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Label above content placed among form fields, styled like the labels of the ids fields.' } },
    },
};

export const Caption: StoryObj = {
    render: () => ({
        template: `<span class="caption">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`,
    }),
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Quiet note that accompanies the main text, such as a description or a percentage.' } },
    },
};

export const CaptionStrong: StoryObj = {
    render: () => ({
        template: `<span class="caption-strong">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`,
    }),
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Heading of a small block whose other text is a caption.' } },
    },
};

export const Readout: StoryObj = {
    render: () => ({
        template: `<span class="readout">1.23 x 4.56</span>`,
    }),
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Live value displayed over the canvas.' } },
    },
};

export const CanvasLabel: StoryObj = {
    render: () => ({
        template: `<span class="canvas-label">Lorem ipsum</span>`,
    }),
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Name of an object on the canvas, shown next to it.' } },
    },
};

export const EmptyState: StoryObj = {
    render: () => ({
        template: `<span class="empty-state">Lorem ipsum</span>`,
    }),
    parameters: {
        controls: { disable: true },
        docs: { description: { story: 'Text shown in place of missing content.' } },
    },
};
