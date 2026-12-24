import { signal } from '@angular/core';
import { render, screen, waitForElementToBeRemoved } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IdsError } from 'irr-design-system/form';
import { IdsAutocomplete } from './autocomplete';
import { IdsOption } from './option/option';

const imports = [IdsAutocomplete, IdsOption, IdsError];

const options = `
    <ids-option value="Dolor">Dolor</ids-option>
    <ids-option value="Sit" disabled>Sit</ids-option>
    <ids-option value="Amet">Amet</ids-option>
`;

async function focusCombobox(user: ReturnType<typeof userEvent.setup>): Promise<HTMLElement> {
    await user.tab();
    return screen.getByRole('combobox', { name: 'Lorem' });
}

function activeOptionName(combobox: HTMLElement): string | null {
    const activeId = combobox.getAttribute('aria-activedescendant');
    return activeId ? (document.getElementById(activeId)?.textContent.trim() ?? null) : null;
}

async function renderAutocomplete(value = signal('')): Promise<void> {
    await render(`<ids-autocomplete label="Lorem" [(value)]="value">${options}</ids-autocomplete><button>Outside</button>`, {
        imports,
        componentProperties: { value },
    });
}

const scrollIntoView = vi.fn();

describe('IdsAutocomplete', () => {
    beforeEach(() => {
        scrollIntoView.mockClear();
        Element.prototype.scrollIntoView = scrollIntoView;
    });

    it('writes the typed text into the value', async () => {
        const user = userEvent.setup();
        const value = signal('');
        await renderAutocomplete(value);

        await user.type(screen.getByRole('combobox', { name: 'Lorem' }), 'ipsum');

        expect(value()).toBe('ipsum');
    });

    it('keeps the list closed initially', async () => {
        await renderAutocomplete();

        expect(screen.getByRole('combobox', { name: 'Lorem' }).getAttribute('aria-expanded')).toBe('false');
        expect(screen.queryByRole('listbox')).toBeNull();
    });

    it('opens the list named by the label when typing', async () => {
        const user = userEvent.setup();
        await renderAutocomplete();

        await user.type(screen.getByRole('combobox', { name: 'Lorem' }), 'd');

        expect(await screen.findByRole('listbox', { name: 'Lorem' })).not.toBeNull();
    });

    it('opens the list when the field is clicked', async () => {
        const user = userEvent.setup();
        await renderAutocomplete();

        await user.click(screen.getByRole('combobox', { name: 'Lorem' }));

        expect(await screen.findByRole('option', { name: 'Dolor' })).not.toBeNull();
    });

    it('is expanded and points aria-controls at the open list', async () => {
        const user = userEvent.setup();
        await renderAutocomplete();
        const combobox = screen.getByRole('combobox', { name: 'Lorem' });

        await user.click(combobox);
        const listbox = await screen.findByRole('listbox');

        expect(combobox.getAttribute('aria-expanded')).toBe('true');
        expect(combobox.getAttribute('aria-controls')).toBe(listbox.id);
    });

    it('keeps the list closed when there are no options', async () => {
        const user = userEvent.setup();
        await render('<ids-autocomplete label="Lorem" />', { imports });
        const combobox = screen.getByRole('combobox', { name: 'Lorem' });

        await user.click(combobox);

        expect(combobox.getAttribute('aria-expanded')).toBe('false');
        expect(screen.queryByRole('listbox')).toBeNull();
    });

    it('writes the clicked option into the value and closes the list', async () => {
        const user = userEvent.setup();
        const value = signal('');
        await renderAutocomplete(value);

        await user.click(screen.getByRole('combobox', { name: 'Lorem' }));
        await user.click(await screen.findByRole('option', { name: 'Dolor' }));

        expect(value()).toBe('Dolor');
        expect(screen.getByRole('combobox', { name: 'Lorem' }).getAttribute('aria-expanded')).toBe('false');
    });

    it('keeps focus in the field when an option is clicked', async () => {
        const user = userEvent.setup();
        await renderAutocomplete();
        const combobox = screen.getByRole('combobox', { name: 'Lorem' });

        await user.click(combobox);
        await user.click(await screen.findByRole('option', { name: 'Dolor' }));

        expect(document.activeElement).toBe(combobox);
    });

    it('keeps the list open and focus in the field when the list is clicked outside an option', async () => {
        const user = userEvent.setup();
        await renderAutocomplete();
        const combobox = screen.getByRole('combobox', { name: 'Lorem' });

        await user.click(combobox);
        await user.click(await screen.findByRole('listbox'));

        expect(combobox.getAttribute('aria-expanded')).toBe('true');
        expect(document.activeElement).toBe(combobox);
    });

    it('marks a disabled option and ignores clicks on it', async () => {
        const user = userEvent.setup();
        const value = signal('');
        await renderAutocomplete(value);

        await user.click(screen.getByRole('combobox', { name: 'Lorem' }));
        const option = await screen.findByRole('option', { name: 'Sit' });
        await user.click(option);

        expect(option.getAttribute('aria-disabled')).toBe('true');
        expect(value()).toBe('');
    });

    it('closes the list on a click outside', async () => {
        const user = userEvent.setup();
        await renderAutocomplete();

        await user.click(screen.getByRole('combobox', { name: 'Lorem' }));
        await screen.findByRole('listbox');
        await user.click(screen.getByRole('button', { name: 'Outside' }));

        expect(screen.getByRole('combobox', { name: 'Lorem' }).getAttribute('aria-expanded')).toBe('false');
    });

    it('emits touch when the field loses focus', async () => {
        const user = userEvent.setup();
        const onTouch = vi.fn();
        await render('<ids-autocomplete label="Lorem" (touch)="onTouch()" /><button>Outside</button>', {
            imports,
            componentProperties: { onTouch },
        });

        await user.click(screen.getByRole('combobox', { name: 'Lorem' }));
        await user.click(screen.getByRole('button', { name: 'Outside' }));

        expect(onTouch).toHaveBeenCalledOnce();
    });

    it.each([{ disabled: true }, { disabled: false }])('disables the field: $disabled', async ({ disabled }) => {
        await render('<ids-autocomplete label="Lorem" [disabled]="disabled" />', {
            imports,
            componentProperties: { disabled },
        });

        expect(screen.getByRole<HTMLInputElement>('combobox', { name: 'Lorem' }).disabled).toBe(disabled);
    });

    it('keeps a read-only field focusable but not editable', async () => {
        const user = userEvent.setup();
        const value = signal('ipsum');
        await render(`<ids-autocomplete label="Lorem" readonly [(value)]="value">${options}</ids-autocomplete>`, {
            imports,
            componentProperties: { value },
        });
        const combobox = await focusCombobox(user);

        await user.keyboard('dolor{Escape}');

        expect(document.activeElement).toBe(combobox);
        expect(combobox.getAttribute('aria-readonly')).toBe('true');
        expect(value()).toBe('ipsum');
    });

    it('keeps the list of a read-only field closed on click and ArrowDown', async () => {
        const user = userEvent.setup();
        await render(`<ids-autocomplete label="Lorem" readonly>${options}</ids-autocomplete>`, { imports });
        const combobox = screen.getByRole('combobox', { name: 'Lorem' });

        await user.click(combobox);
        await user.keyboard('{ArrowDown}');

        expect(combobox.getAttribute('aria-expanded')).toBe('false');
        expect(screen.queryByRole('listbox')).toBeNull();
    });

    it('keeps the list closed when a clicked read-only field becomes editable', async () => {
        const user = userEvent.setup();
        const { rerender } = await render(`<ids-autocomplete label="Lorem" [readonly]="readonly">${options}</ids-autocomplete>`, {
            imports,
            componentProperties: { readonly: true },
        });
        const combobox = screen.getByRole('combobox', { name: 'Lorem' });
        await user.click(combobox);

        await rerender({ componentProperties: { readonly: false }, partialUpdate: true });

        expect(combobox.hasAttribute('aria-readonly')).toBe(false);
        expect(combobox.getAttribute('aria-expanded')).toBe('false');
    });

    it('does not reopen the list or restore the active option after the field was read-only for a while', async () => {
        const user = userEvent.setup();
        const { rerender } = await render(`<ids-autocomplete label="Lorem" [readonly]="readonly">${options}</ids-autocomplete>`, {
            imports,
            componentProperties: { readonly: false },
        });
        const combobox = await focusCombobox(user);
        await user.keyboard('{ArrowDown}');

        await rerender({ componentProperties: { readonly: true }, partialUpdate: true });
        await rerender({ componentProperties: { readonly: false }, partialUpdate: true });

        expect(combobox.getAttribute('aria-expanded')).toBe('false');

        await user.click(combobox);

        expect(combobox.getAttribute('aria-expanded')).toBe('true');
        expect(activeOptionName(combobox)).toBeNull();
    });

    it('hides the error of a read-only field', async () => {
        await render(
            `<ids-autocomplete label="Lorem" invalid touched readonly>
                <ids-error>Dolor sit</ids-error>
            </ids-autocomplete>`,
            { imports },
        );

        expect(screen.getByRole('combobox', { name: 'Lorem' }).hasAttribute('aria-invalid')).toBe(false);
        expect(screen.queryByText('Dolor sit')).toBeNull();
    });

    it.each([{ required: true }, { required: false }])('marks the field as required: $required', async ({ required }) => {
        await render('<ids-autocomplete label="Lorem" [required]="required" />', {
            imports,
            componentProperties: { required },
        });

        expect(screen.getByRole<HTMLInputElement>('combobox', { name: 'Lorem' }).required).toBe(required);
    });

    it('uses the bound id for the field and its label', async () => {
        const { rerender } = await render('<ids-autocomplete label="Lorem" [id]="id" />', { imports: imports, componentProperties: { id: 'ipsum' } });

        await rerender({ componentProperties: { id: 'dolor' }, partialUpdate: true });

        expect(screen.getByRole('combobox', { name: 'Lorem' }).id).toBe('dolor');
    });

    it('keeps the label as the accessible name when it is hidden', async () => {
        await render('<ids-autocomplete label="Lorem" hideLabel />', { imports });

        expect(screen.getByRole('combobox', { name: 'Lorem' })).toBeTruthy();
    });

    it('links the shown error to the field', async () => {
        await render(
            `<ids-autocomplete label="Lorem" invalid touched>
                <ids-error>Dolor sit</ids-error>
            </ids-autocomplete>`,
            { imports },
        );

        const combobox = screen.getByRole('combobox', { name: 'Lorem' });
        const describedBy = combobox.getAttribute('aria-describedby');
        expect(combobox.getAttribute('aria-invalid')).toBe('true');
        expect(document.getElementById(describedBy!)?.textContent.trim()).toBe('Dolor sit');
    });

    describe('keyboard', () => {
        it('opens the list on ArrowDown and activates the first option', async () => {
            const user = userEvent.setup();
            await renderAutocomplete();
            const combobox = await focusCombobox(user);

            await user.keyboard('{ArrowDown}');

            expect(combobox.getAttribute('aria-expanded')).toBe('true');
            expect(activeOptionName(combobox)).toBe('Dolor');
            expect((await screen.findByRole('option', { name: 'Dolor' })).getAttribute('aria-selected')).toBe('true');
        });

        it('opens the list on ArrowUp and activates the last option', async () => {
            const user = userEvent.setup();
            await renderAutocomplete();
            const combobox = await focusCombobox(user);

            await user.keyboard('{ArrowUp}');

            expect(activeOptionName(combobox)).toBe('Amet');
        });

        it('moves through enabled options with wrapping', async () => {
            const user = userEvent.setup();
            await renderAutocomplete();
            const combobox = await focusCombobox(user);

            await user.keyboard('{ArrowDown}{ArrowDown}');
            expect(activeOptionName(combobox)).toBe('Amet');

            await user.keyboard('{ArrowDown}');
            expect(activeOptionName(combobox)).toBe('Dolor');

            await user.keyboard('{ArrowUp}');
            expect(activeOptionName(combobox)).toBe('Amet');
        });

        it('scrolls the active option into view', async () => {
            const user = userEvent.setup();
            await renderAutocomplete();
            await focusCombobox(user);

            await user.keyboard('{ArrowUp}');

            expect((scrollIntoView.mock.contexts.at(-1) as HTMLElement).textContent.trim()).toBe('Amet');
        });

        it('clears the active option when the app removes it', async () => {
            const user = userEvent.setup();
            const showDolor = signal(true);
            await render(
                `<ids-autocomplete label="Lorem">
                    @if (showDolor()) {
                        <ids-option value="Dolor">Dolor</ids-option>
                    }
                    <ids-option value="Amet">Amet</ids-option>
                </ids-autocomplete>`,
                { imports, componentProperties: { showDolor } },
            );
            const combobox = await focusCombobox(user);
            await user.keyboard('{ArrowDown}');

            showDolor.set(false);
            await waitForElementToBeRemoved(() => screen.queryByRole('option', { name: 'Dolor' }));

            expect(combobox.getAttribute('aria-expanded')).toBe('true');
            expect(combobox.hasAttribute('aria-activedescendant')).toBe(false);
        });

        it('opens the list on Alt+ArrowDown without activating an option', async () => {
            const user = userEvent.setup();
            await renderAutocomplete();
            const combobox = await focusCombobox(user);

            await user.keyboard('{Alt>}{ArrowDown}{/Alt}');

            expect(combobox.getAttribute('aria-expanded')).toBe('true');
            expect(combobox.hasAttribute('aria-activedescendant')).toBe(false);
        });

        it('closes the list on Alt+ArrowUp', async () => {
            const user = userEvent.setup();
            await renderAutocomplete();
            const combobox = await focusCombobox(user);

            await user.keyboard('{ArrowDown}{Alt>}{ArrowUp}{/Alt}');

            expect(combobox.getAttribute('aria-expanded')).toBe('false');
        });

        it('writes the active option into the value on Enter and closes the list', async () => {
            const user = userEvent.setup();
            const value = signal('');
            await renderAutocomplete(value);
            const combobox = await focusCombobox(user);

            await user.keyboard('{ArrowUp}{Enter}');

            expect(value()).toBe('Amet');
            expect(combobox.getAttribute('aria-expanded')).toBe('false');
        });

        it('keeps the typed text on Enter without an active option', async () => {
            const user = userEvent.setup();
            const value = signal('');
            await renderAutocomplete(value);
            await focusCombobox(user);

            await user.keyboard('ipsum{Enter}');

            expect(value()).toBe('ipsum');
        });

        it('closes the list on Escape and keeps the text, then clears the text on another Escape', async () => {
            const user = userEvent.setup();
            const value = signal('');
            await renderAutocomplete(value);
            const combobox = await focusCombobox(user);

            await user.keyboard('ipsum{Escape}');

            expect(combobox.getAttribute('aria-expanded')).toBe('false');
            expect(value()).toBe('ipsum');

            await user.keyboard('{Escape}');

            expect(value()).toBe('');
        });

        it.each(['a', '{ArrowLeft}', '{ArrowRight}', '{Home}', '{End}'])('returns to the text on %s', async (key) => {
            const user = userEvent.setup();
            await renderAutocomplete();
            const combobox = await focusCombobox(user);

            await user.keyboard(`{ArrowDown}${key}`);

            expect(combobox.getAttribute('aria-expanded')).toBe('true');
            expect(combobox.hasAttribute('aria-activedescendant')).toBe(false);
        });

        it('closes the list on Tab without choosing an option', async () => {
            const user = userEvent.setup();
            const value = signal('');
            await renderAutocomplete(value);
            const combobox = await focusCombobox(user);

            await user.keyboard('{ArrowDown}');
            await user.tab();

            expect(combobox.getAttribute('aria-expanded')).toBe('false');
            expect(value()).toBe('');
        });
    });
});
