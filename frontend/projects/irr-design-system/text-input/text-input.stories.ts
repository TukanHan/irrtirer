import { type Injector, signal } from '@angular/core';
import { disabled, form, FormField, readonly, required } from '@angular/forms/signals';
import { createApplication } from '@angular/platform-browser';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsError, IdsPrefix, IdsSuffix } from 'irr-design-system/form';
import { IdsIcon } from 'irr-design-system/icon';
import { pseudoStates, StateMatrix } from 'storybook-doc/state-matrix';
import { elem } from 'storybook-doc/template-builder';
import { IdsTextInput } from './text-input';

type TextInputStoryArgs = IdsTextInput & {
    showPrefix: boolean;
    showSuffix: boolean;
};

// `form()` needs an injector, but Storybook's render function runs before the story's Angular app exists.
const formsApp = createApplication();

const meta: Meta<TextInputStoryArgs> = {
    title: 'Design System/Text Input',
    component: IdsTextInput,
    tags: ['autodocs', 'archetype:field'],
    loaders: [async () => ({ injector: (await formsApp).injector })],
    decorators: [
        moduleMetadata({
            imports: [FormField, IdsError, IdsPrefix, IdsSuffix, IdsFlatButton, IdsIcon],
        }),
    ],
    argTypes: {
        showPrefix: { description: 'Projects a search icon into the `idsPrefix` slot.', control: 'boolean', table: { category: 'playground' } },
        showSuffix: { description: 'Projects a clear button into the `idsSuffix` slot.', control: 'boolean', table: { category: 'playground' } },
        invalid: { control: false },
        touched: { control: false },
        valueChange: { action: 'valueChange', control: false },
        touch: { action: 'touch', control: false },
    },
};

export default meta;
type Story = StoryObj<TextInputStoryArgs>;

export const Default: Story = {
    args: {
        value: 'Lorem ipsum',
        showPrefix: false,
        showSuffix: false,
        label: 'Label',
        hideLabel: false,
        placeholder: 'Dolor sit amet',
        disabled: false,
        readonly: false,
        required: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ query: String(args.value) });
        const searchForm = form(
            model,
            (path) => {
                required(path.query, { message: 'Lorem ipsum dolor sit amet', when: () => !!args.required });
                disabled(path.query, { when: () => !!args.disabled });
                readonly(path.query, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );

        return {
            props: { ...args, searchForm },
            // `disabled`, `readonly` and `required` come from the form, so they are not bound on the element.
            template: elem('ids-text-input')
                .withBinding('formField', 'searchForm.query')
                .withOutput('valueChange')
                .withOutput('touch')
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .withInput('placeholder', args.placeholder, '')
                .withContent(
                    args.showPrefix && elem('ids-icon').withAttribute('idsPrefix').withAttribute('name', 'search'),
                    args.showSuffix &&
                        !args.readonly &&
                        elem('ids-flat-button')
                            .withAttribute('idsSuffix')
                            .withStyle('--ids-flat-button-size', '32px')
                            .withOutput('clicked', "searchForm.query().value.set('')")
                            .withContent(elem('ids-icon').withAttribute('name', 'close')),
                    elem('ids-error').withContent('@for (error of searchForm.query().errors(); track error.kind) {\n    {{ error.message }}\n}'),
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
            states: ['rest', 'hover', 'focus'],
        },
        template: `
            <sb-state-matrix [sections]="sections" [states]="states">
                <ng-template let-section let-state="state">
                    <ids-text-input
                        [label]="state"
                        [value]="section.empty ? '' : 'Lorem ipsum'"
                        placeholder="Dolor sit amet"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                        [readonly]="section.readonly"
                    >
                        <ids-error>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam</ids-error>
                    </ids-text-input>
                </ng-template>
            </sb-state-matrix>
        `,
    }),
};
