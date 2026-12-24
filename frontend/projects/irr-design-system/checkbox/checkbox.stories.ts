import { type Injector, signal } from '@angular/core';
import { disabled, form, FormField, readonly } from '@angular/forms/signals';
import { createApplication } from '@angular/platform-browser';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { pseudoStates, StateMatrix } from 'storybook-doc/state-matrix';
import { elem } from 'storybook-doc/template-builder';
import { IdsCheckbox } from './checkbox';

const formsApp = createApplication();

const meta: Meta<IdsCheckbox> = {
    title: 'Design System/Checkbox',
    component: IdsCheckbox,
    tags: ['autodocs', 'archetype:value-control'],
    loaders: [async () => ({ injector: (await formsApp).injector })],
    decorators: [moduleMetadata({ imports: [FormField] })],
    argTypes: {
        checkedChange: { action: 'checkedChange', control: false },
        touch: { action: 'touch', control: false },
    },
};

export default meta;
type Story = StoryObj<IdsCheckbox>;

export const Default: Story = {
    args: {
        checked: true,
        label: 'Label',
        hideLabel: false,
        disabled: false,
        readonly: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ enabled: Boolean(args.checked) });
        const optionsForm = form(
            model,
            (path) => {
                disabled(path.enabled, { when: () => !!args.disabled });
                readonly(path.enabled, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );

        return {
            props: { ...args, optionsForm },
            template: elem('ids-checkbox')
                .withBinding('formField', 'optionsForm.enabled')
                .withOutput('checkedChange')
                .withOutput('touch')
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .build(),
        };
    },
};

export const States: Story = {
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates(':is(.ids-checkbox-row, .ids-checkbox-control)'),
    },
    render: () => ({
        props: {
            sections: [
                { name: 'unchecked', checked: false },
                { name: 'checked', checked: true },
            ],
            states: ['rest', 'hover', 'focus-visible', 'active', 'read-only', 'disabled'],
        },
        template: `
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-checkbox
                        [label]="state"
                        [checked]="section.checked"
                        [readonly]="state === 'read-only'"
                        [disabled]="state === 'disabled'"
                    />
                </ng-template>
            </sb-state-matrix>
        `,
    }),
};
