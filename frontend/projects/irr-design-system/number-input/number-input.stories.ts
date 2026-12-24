import { type Injector, signal } from '@angular/core';
import { disabled, form, FormField, max, min, readonly, required } from '@angular/forms/signals';
import { createApplication } from '@angular/platform-browser';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { IdsError, IdsPrefix, IdsSuffix } from 'irr-design-system/form';
import { IdsIcon } from 'irr-design-system/icon';
import { pseudoStates, StateMatrix } from 'storybook-doc/state-matrix';
import { elem } from 'storybook-doc/template-builder';
import { IdsNumberInput } from './number-input';

type NumberInputStoryArgs = IdsNumberInput & {
    showPrefix: boolean;
    showSuffix: boolean;
};

// `form()` needs an injector, but Storybook's render function runs before the story's Angular app exists.
const formsApp = createApplication();

const meta: Meta<NumberInputStoryArgs> = {
    title: 'Design System/Number Input',
    component: IdsNumberInput,
    tags: ['autodocs', 'archetype:field'],
    loaders: [async () => ({ injector: (await formsApp).injector })],
    decorators: [
        moduleMetadata({
            imports: [FormField, IdsError, IdsPrefix, IdsSuffix, IdsIcon],
        }),
    ],
    argTypes: {
        showPrefix: { description: 'Projects a thermostat icon into the `idsPrefix` slot.', control: 'boolean', table: { category: 'playground' } },
        showSuffix: { description: 'Projects a unit into the `idsSuffix` slot.', control: 'boolean', table: { category: 'playground' } },
        min: { control: 'number' },
        max: { control: 'number' },
        invalid: { control: false },
        touched: { control: false },
        valueChange: { action: 'valueChange', control: false },
        touch: { action: 'touch', control: false },
    },
};

export default meta;
type Story = StoryObj<NumberInputStoryArgs>;

export const Default: Story = {
    args: {
        value: 23,
        showPrefix: false,
        showSuffix: false,
        label: 'Label',
        hideLabel: false,
        placeholder: 'Lorem ipsum',
        step: 1,
        min: 0,
        max: 30,
        disabled: false,
        readonly: false,
        required: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ temperature: Number(args.value) });
        const temperatureForm = form(
            model,
            (path) => {
                required(path.temperature, { message: 'Value is required', when: () => !!args.required });
                if (args.min !== undefined) {
                    min(path.temperature, args.min, { message: `Value must be at least ${args.min}` });
                }
                if (args.max !== undefined) {
                    max(path.temperature, args.max, { message: `Value must be at most ${args.max}` });
                }
                disabled(path.temperature, { when: () => !!args.disabled });
                readonly(path.temperature, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );

        return {
            props: { ...args, temperatureForm },
            // `disabled`, `readonly` and `required` come from the form, so they are not bound on the element.
            template: elem('ids-number-input')
                .withBinding('formField', 'temperatureForm.temperature')
                .withOutput('valueChange')
                .withOutput('touch')
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .withInput('placeholder', args.placeholder, '')
                .withInput('step', args.step, 1)
                .withContent(
                    args.showPrefix && elem('ids-icon').withAttribute('idsPrefix').withAttribute('name', 'thermostat'),
                    args.showSuffix && elem('span').withAttribute('idsSuffix').withContent('℃'),
                    elem('ids-error').withContent(
                        '@for (error of temperatureForm.temperature().errors(); track error.kind) {\n    {{ error.message }}\n}',
                    ),
                )
                .build(),
        };
    },
};

export const States: Story = {
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('.ids-number-input-control'),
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
            states: ['rest', 'hover', 'focus'],
        },
        template: `
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-number-input
                        [label]="state"
                        [value]="section.empty ? null : 23"
                        placeholder="Lorem ipsum"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                        [readonly]="section.readonly"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-number-input>
                </ng-template>
            </sb-state-matrix>
        `,
    }),
};
