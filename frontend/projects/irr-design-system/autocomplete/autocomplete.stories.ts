import { computed, type Injector, signal } from '@angular/core';
import { disabled, form, FormField, readonly, required } from '@angular/forms/signals';
import { createApplication } from '@angular/platform-browser';
import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import { IdsError } from 'irr-design-system/form';
import { pseudoStates, StateMatrix } from 'storybook-doc/state-matrix';
import { elem } from 'storybook-doc/template-builder';
import { IdsAutocomplete } from './autocomplete';
import { IdsOption } from './option/option';

// `form()` needs an injector, but Storybook's render function runs before the story's Angular app exists.
const formsApp = createApplication();

const names = ['Aldoria', 'Brennhal', 'Duskmere', 'Elvanor', 'Kharzun', 'Morvath', 'Ostravel', 'Quillon', 'Tarnwick', 'Velmora', 'Zephyrine'];

const meta: Meta<IdsAutocomplete> = {
    title: 'Design System/Autocomplete',
    component: IdsAutocomplete,
    subcomponents: { IdsOption },
    tags: ['autodocs', 'archetype:field'],
    loaders: [async () => ({ injector: (await formsApp).injector })],
    decorators: [moduleMetadata({ imports: [FormField, IdsOption, IdsError] })],
    argTypes: {
        invalid: { control: false },
        touched: { control: false },
        valueChange: { action: 'valueChange', control: false },
        touch: { action: 'touch', control: false },
    },
};

export default meta;
type Story = StoryObj<IdsAutocomplete>;

export const Default: Story = {
    args: {
        value: '',
        label: 'Label',
        hideLabel: false,
        placeholder: 'Dolor sit amet',
        disabled: false,
        readonly: false,
        required: false,
    },
    render: (args, { loaded }) => {
        const model = signal({ name: String(args.value) });
        const nameForm = form(
            model,
            (path) => {
                required(path.name, { message: 'Lorem ipsum dolor sit amet', when: () => !!args.required });
                disabled(path.name, { when: () => !!args.disabled });
                readonly(path.name, { when: () => !!args.readonly });
            },
            { injector: loaded['injector'] as Injector },
        );
        const filteredNames = computed(() => {
            const query = nameForm.name().value().toLowerCase();
            return names.filter((name) => name.toLowerCase().includes(query));
        });

        return {
            props: { ...args, nameForm, filteredNames },
            // `disabled`, `readonly` and `required` come from the form, so they are not bound on the element.
            template: elem('ids-autocomplete')
                .withBinding('formField', 'nameForm.name')
                .withOutput('valueChange')
                .withOutput('touch')
                .withInput('label', args.label)
                .withInput('hideLabel', args.hideLabel, false)
                .withInput('placeholder', args.placeholder, '')
                .withContent(
                    `@for (name of filteredNames(); track name) {\n    <ids-option [value]="name" [disabled]="name === 'Ostravel'">{{ name }}</ids-option>\n}`,
                    elem('ids-error').withContent('@for (error of nameForm.name().errors(); track error.kind) {\n    {{ error.message }}\n}'),
                )
                .build(),
        };
    },
    beforeEach: () => async () => {
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
    },
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('combobox', { name: 'Label' }));
        await userEvent.keyboard('{ArrowDown}');
    },
};

export const States: Story = {
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('input'),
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
                    <ids-autocomplete
                        [label]="state"
                        [value]="section.empty ? '' : 'Lorem ipsum'"
                        placeholder="Dolor sit amet"
                        [invalid]="section.invalid"
                        [touched]="section.invalid"
                        [disabled]="section.disabled"
                        [readonly]="section.readonly"
                    >
                        <ids-error>Lorem ipsum dolor sit amet</ids-error>
                    </ids-autocomplete>
                </ng-template>
            </sb-state-matrix>
        `,
    }),
};
