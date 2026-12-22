import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { action } from 'storybook/actions';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import { IdsFramedButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { cssPropertyArgTypes } from 'storybook-doc/css-properties';
import { pseudoStates, StateMatrix } from 'storybook-doc/state-matrix';
import { elem, type ElemBuilder } from 'storybook-doc/template-builder';
import { IdsMenu } from './menu';
import { IdsMenuItem } from './menu-item/menu-item';
import { IdsMenuRadioGroup } from './menu-radio-group/menu-radio-group';
import { IdsMenuRadioItem } from './menu-radio-item/menu-radio-item';
import { IdsMenuSeparator } from './menu-separator/menu-separator';
import { IdsMenuTrigger } from './menu-trigger/menu-trigger';

type IdsMenuStoryArgs = IdsMenu & {
    icons: boolean;
    shortcuts: boolean;
    '--ids-menu-padding': string;
    '--ids-menu-item-size': string;
};

const meta: Meta<IdsMenuStoryArgs> = {
    title: 'Design System/Menu',
    component: IdsMenu,
    subcomponents: { IdsMenuTrigger, IdsMenuItem, IdsMenuRadioGroup, IdsMenuRadioItem, IdsMenuSeparator },
    tags: ['autodocs', 'archetype:floating-layer'],
    decorators: [
        moduleMetadata({
            imports: [IdsFramedButton, IdsMenuTrigger, IdsMenuItem, IdsMenuRadioGroup, IdsMenuRadioItem, IdsMenuSeparator, IdsIcon],
        }),
    ],
    argTypes: {
        icons: {
            control: 'boolean',
            description: 'Shows the `ids-icon` of the items that have one.',
            table: { category: 'playground' },
        },
        shortcuts: {
            control: 'boolean',
            description: 'Shows the `shortcut` of the items that have one.',
            table: { category: 'playground' },
        },
        isOpen: { control: false, table: { defaultValue: { summary: 'false' } } },
        close: { control: false },
        ...cssPropertyArgTypes({
            '--ids-menu-padding': {
                description: 'Padding of the panel. Set it on the `panelClass` class: the panel is rendered outside `ids-menu`.',
                syntax: '<length>',
                defaultValue: '0.25rem 0.25rem',
                control: false,
            },
            '--ids-menu-item-size': {
                description: 'Height of a menu item. Set it on the `panelClass` class: the items are rendered outside `ids-menu`.',
                syntax: '<length>',
                defaultValue: '1.75rem',
                control: false,
            },
        }),
    },
};

export default meta;
type Story = StoryObj<IdsMenuStoryArgs>;

function menuItem(args: Pick<IdsMenuStoryArgs, 'icons' | 'shortcuts'>, label: string, icon = '', shortcut = ''): ElemBuilder {
    const content = args.icons && icon ? [elem('ids-icon').withInput('name', icon, ''), label] : [label];

    return elem('ids-menu-item')
        .withInput('shortcut', args.shortcuts ? shortcut : '', '')
        .withOutput('clicked')
        .withContent(...content);
}

function radioItem(label: string): ElemBuilder {
    return elem('ids-menu-radio-item').withInput('value', label.toLowerCase()).withOutput('clicked').withContent(label);
}

export const Default: Story = {
    args: {
        icons: true,
        shortcuts: true,
    },
    render: (args) => ({
        props: { ...args, clicked: action('clicked'), realm: 'lunaris' },
        template: [
            elem('ids-framed-button').withBinding('idsMenuTriggerFor', 'menu').withContent('Aldoria').build(),
            elem('ids-menu')
                .withAttribute('#menu')
                .withInput('panelClass', args.panelClass, '')
                .withContent(
                    menuItem(args, 'Velmora', '', 'Control+D'),
                    menuItem(args, 'Kharzun', 'castle'),
                    menuItem(args, 'Ostravel', 'forest', 'Control+O').withInput('disabled', true, false),
                    elem('ids-menu-separator'),
                    menuItem(args, 'Brennhal', 'delete', 'Delete').withInput('variant', 'danger', 'neutral'),
                    elem('ids-menu-radio-group')
                        .withInput('ariaLabel', 'Lorem ipsum')
                        .withAttribute('[(value)]', 'realm')
                        .withContent(radioItem('Lunaris'), radioItem('Solveig')),
                )
                .build(),
        ].join('\n'),
    }),
    beforeEach: () => async () => {
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
    },
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Aldoria' }));
    },
};

export const States: Story = {
    decorators: [moduleMetadata({ imports: [StateMatrix] })],
    parameters: {
        controls: { disable: true },
        pseudo: pseudoStates('button'),
    },
    render: () => ({
        props: {
            sections: [{ name: 'neutral' }, { name: 'danger' }, { name: 'checked' }],
            states: ['rest', 'hover', 'focus-visible', 'active', 'disabled'],
        },
        // `role="menu"` gives each `menuitem` its required parent; the real panel lives in an overlay the matrix cannot hold.
        template: `
            <sb-state-matrix [sections]="sections" [states]="states" layout="flow">
                <ng-template let-section let-state="state">
                    <div role="menu" [attr.aria-label]="state">
                        @if (section.name === 'checked') {
                            <ids-menu-radio-group [ariaLabel]="state" [value]="state">
                                <ids-menu-radio-item [value]="state" [disabled]="state === 'disabled'">{{ state }}</ids-menu-radio-item>
                            </ids-menu-radio-group>
                        } @else {
                            <ids-menu-item [variant]="section.name" [disabled]="state === 'disabled'">{{ state }}</ids-menu-item>
                        }
                    </div>
                </ng-template>
            </sb-state-matrix>
        `,
    }),
};
