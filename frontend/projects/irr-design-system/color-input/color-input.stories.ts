import { type Injector, signal } from '@angular/core';
import { disabled, form, FormField, readonly, required } from '@angular/forms/signals';
import { createApplication } from '@angular/platform-browser';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { IdsError } from 'irr-design-system/form';
import { pseudoStates, StateMatrix } from 'storybook-doc/state-matrix';
import { elem } from 'storybook-doc/template-builder';
import { IdsColorInput } from './color-input';

const formsApp = createApplication();

const meta: Meta<IdsColorInput> = {
    title: 'Design System/Color Input',
    component: IdsColorInput,
    tags: ['autodocs', 'archetype:field'],
    loaders: [async () => ({ injector: (await formsApp).injector })],
    decorators: [moduleMetadata({ imports: [FormField, IdsError] })],
    argTypes: {
        value: { control: 'text' },
        invalid: { control: false },
        touched: { control: false },
        valueChange: { action: 'valueChange', control: false },
        touch: { action: 'touch', control: false },
    },
};

export default meta;
type Story = StoryObj<IdsColorInput>;

export const Default: Story = {
    args: {
        value: '#2C96D3',
        label: 'Label',
        hideLabel: false,
        placeholder: '#RRGGBB',
        disabled: false,
        readonly: false,
        required: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ color: String(args.value) });
        const colorForm = form(
            model,
            (path) => {
                required(path.color, { message: 'Lorem ipsum dolor sit amet', when: () => !!args.required });
                disabled(path.color, { when: () => !!args.disabled });
                readonly(path.color, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );

        return {
            props: { ...args, colorForm },
            template: elem('ids-color-input')
                .withBinding('formField', 'colorForm.color')
                .withOutput('valueChange')
                .withOutput('touch')
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .withInput('placeholder', args.placeholder, '')
                .withContent(
                    elem('ids-error').withContent('@for (error of colorForm.color().errors(); track error.kind) {\n    {{ error.message }}\n}'),
                )
                .build(),
        };
    },
};

export const States: Story = {
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('.ids-field-control'),
    },
    render: () => ({
        props: {
            sections: [
                { name: 'valid', invalid: false, disabled: false },
                { name: 'empty', invalid: false, disabled: false, empty: true },
                { name: 'invalid', invalid: true, disabled: false },
                { name: 'read-only', invalid: false, disabled: false, readonly: true },
                { name: 'disabled', invalid: false, disabled: true },
            ],
            states: ['rest', 'hover', 'focus', 'active'],
        },
        template: `
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-color-input
                        [label]="state"
                        [value]="section.empty ? '' : '#2C96D3'"
                        placeholder="#RRGGBB"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                        [readonly]="section.readonly"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-color-input>
                </ng-template>
            </sb-state-matrix>
        `,
    }),
};
