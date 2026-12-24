import { type Injector, signal } from '@angular/core';
import { disabled, form, FormField, max, min, readonly } from '@angular/forms/signals';
import { createApplication } from '@angular/platform-browser';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { cssPropertyArgTypes } from 'storybook-doc/css-properties';
import { pseudoStates, StateMatrix } from 'storybook-doc/state-matrix';
import { elem } from 'storybook-doc/template-builder';
import { IdsSlider } from './slider';

type SliderStoryArgs = IdsSlider & {
    '--ids-slider-track-background': string;
    '--ids-slider-fill-color': string;
    '--ids-slider-thumb-color': string;
    '--ids-slider-track-height': string;
    '--ids-slider-thumb-border-color': string;
    '--ids-slider-thumb-border-width': string;
};

const formsApp = createApplication();

const meta: Meta<SliderStoryArgs> = {
    title: 'Design System/Slider',
    component: IdsSlider,
    tags: ['autodocs', 'archetype:value-control'],
    loaders: [async () => ({ injector: (await formsApp).injector })],
    decorators: [moduleMetadata({ imports: [FormField] })],
    argTypes: {
        min: { control: 'number' },
        max: { control: 'number' },
        step: { control: 'number' },
        valueChange: { action: 'valueChange', control: false },
        touch: { action: 'touch', control: false },
        ...cssPropertyArgTypes({
            '--ids-slider-track-background': {
                description:
                    'Background of the whole track under the fill: a color or a gradient. A gradient spans the thumb travel: its ends sit under the thumb center at min and max.',
                syntax: '<image>',
                defaultValue: 'neutral track color',
            },
            '--ids-slider-fill-color': {
                description: 'Color of the track part before the thumb.',
                syntax: '<color>',
                defaultValue: 'var(--ids-color-accent-fill)',
            },
            '--ids-slider-thumb-color': {
                description: 'Color of the thumb.',
                syntax: '<color>',
                defaultValue: 'var(--ids-color-on-fill)',
            },
            '--ids-slider-track-height': {
                description: 'Thickness of the track.',
                syntax: '<length>',
                defaultValue: '0.25rem',
            },
            '--ids-slider-thumb-border-color': {
                description: 'Color of the thumb border.',
                syntax: '<color>',
                defaultValue: 'derived from --ids-slider-thumb-color',
            },
            '--ids-slider-thumb-border-width': {
                description: 'Width of the thumb border.',
                syntax: '<length>',
                defaultValue: 'var(--ids-border-width)',
            },
        }),
    },
};

export default meta;
type Story = StoryObj<SliderStoryArgs>;

export const Default: Story = {
    args: {
        value: 60,
        label: 'Label',
        hideLabel: false,
        showValue: true,
        showTicks: false,
        min: 0,
        max: 100,
        step: undefined,
        disabled: false,
        readonly: false,
        '--ids-slider-track-background': '',
        '--ids-slider-fill-color': '',
        '--ids-slider-thumb-color': '',
        '--ids-slider-track-height': '',
        '--ids-slider-thumb-border-color': '',
        '--ids-slider-thumb-border-width': '',
    },
    render: (args, { loaded }) => {
        const model = signal({ density: Number(args.value) });
        const densityForm = form(
            model,
            (path) => {
                if (args.min !== undefined) {
                    min(path.density, args.min);
                }
                if (args.max !== undefined) {
                    max(path.density, args.max);
                }
                disabled(path.density, { when: () => !!args.disabled });
                readonly(path.density, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );

        return {
            props: { ...args, densityForm },
            template: elem('ids-slider')
                .withBinding('formField', 'densityForm.density')
                .withOutput('valueChange')
                .withOutput('touch')
                .withStyle('--ids-slider-track-background', args['--ids-slider-track-background'])
                .withStyle('--ids-slider-fill-color', args['--ids-slider-fill-color'])
                .withStyle('--ids-slider-thumb-color', args['--ids-slider-thumb-color'])
                .withStyle('--ids-slider-track-height', args['--ids-slider-track-height'])
                .withStyle('--ids-slider-thumb-border-color', args['--ids-slider-thumb-border-color'])
                .withStyle('--ids-slider-thumb-border-width', args['--ids-slider-thumb-border-width'])
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .withInput('step', args.step, undefined)
                .withInput('showValue', args.showValue, false)
                .withInput('showTicks', args.showTicks, false)
                .build(),
        };
    },
};

export const States: Story = {
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('.ids-slider-control'),
    },
    render: () => ({
        props: {
            sections: [{ name: 'default' }],
            states: ['rest', 'hover', 'focus-visible', 'active', 'read-only', 'disabled'],
        },
        template: `
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-state="state">
                    <ids-slider [label]="state" [value]="60" showValue [readonly]="state === 'read-only'" [disabled]="state === 'disabled'" />
                </ng-template>
            </sb-state-matrix>
        `,
    }),
};
