import { Meta, StoryObj } from '@storybook/angular';

interface TypographyStoryProps {
    phrase: string;
    typography: 'heading-hero' | 'block-label' | 'block-label-sm' | 'caption' | 'caption-strong';
}

const meta: Meta<TypographyStoryProps> = {
    title: 'Style/Typografia',
    argTypes: {
        phrase: {
            control: 'text',
            description: 'Sample text.',
            table: {
                category: 'Content',
            },
        },
        typography: {
            control: 'radio',
            options: ['heading-hero', 'block-label', 'block-label-sm', 'caption', 'caption-strong'],
            description: 'Typography class applied to the text.',
            table: {
                category: 'Class',
            },
        },
    },
    globals: { locale: 'pl' },
};

export default meta;
type Story = StoryObj<TypographyStoryProps>;

export const Example: Story = {
    args: {
        phrase: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        typography: 'heading-hero',
    },
    render: (args) => ({
        props: args,
        template: `
            <span class="${args.typography}">${args.phrase}</span>
        `,
    }),
};

export const HeadingHero: StoryObj = {
    render: () => ({
        template: `<span class="heading-hero">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>`,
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
