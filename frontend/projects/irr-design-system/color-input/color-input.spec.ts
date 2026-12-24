import { signal, WritableSignal } from '@angular/core';
import { fireEvent, render, screen, waitFor } from '@testing-library/angular';
import userEvent, { UserEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IdsError } from 'irr-design-system/form';
import { IdsColorInput } from './color-input';

interface PanelSetup {
    user: UserEvent;
    value: WritableSignal<string>;
    field: HTMLInputElement;
}

describe('IdsColorInput', () => {
    it('shows the value as a read-only code', async () => {
        const user = userEvent.setup();
        const value = signal('#2C96D3');
        await render('<ids-color-input label="Lorem" [(value)]="value" />', {
            imports: [IdsColorInput],
            componentProperties: { value },
        });
        const field = screen.getByRole<HTMLInputElement>('combobox', { name: 'Lorem' });

        await user.type(field, '1af');

        expect(field.readOnly).toBe(true);
        expect(field.value).toBe('#2C96D3');
        expect(value()).toBe('#2C96D3');
    });

    it('emits touch on blur', async () => {
        const user = userEvent.setup();
        const onTouch = vi.fn();
        await render('<ids-color-input label="Lorem" (touch)="onTouch()" />', {
            imports: [IdsColorInput],
            componentProperties: { onTouch },
        });

        await user.tab();
        await user.tab();

        expect(onTouch).toHaveBeenCalledOnce();
    });

    it.each([{ disabled: true }, { disabled: false }])('disables the field: $disabled', async ({ disabled }) => {
        await render('<ids-color-input label="Lorem" [disabled]="disabled" />', {
            imports: [IdsColorInput],
            componentProperties: { disabled },
        });

        expect(screen.getByRole<HTMLInputElement>('combobox', { name: 'Lorem' }).disabled).toBe(disabled);
    });

    it.each([{ key: '{Enter}' }, { key: ' ' }, { key: '{ArrowDown}' }])(
        'keeps a read-only field focusable and its panel closed on click and $key',
        async ({ key }) => {
            const user = userEvent.setup();
            await render('<ids-color-input label="Lorem" value="#FF0000" readonly />', { imports: [IdsColorInput] });
            const field = screen.getByRole('combobox', { name: 'Lorem' });

            await user.click(field);
            await user.keyboard(key);

            expect(document.activeElement).toBe(field);
            expect(field.getAttribute('aria-readonly')).toBe('true');
            expect(field.getAttribute('aria-expanded')).toBe('false');
            expect(screen.queryByRole('dialog')).toBeNull();
        },
    );

    it('keeps the panel closed when a clicked read-only field becomes editable', async () => {
        const user = userEvent.setup();
        const { rerender } = await render('<ids-color-input label="Lorem" [readonly]="readonly" />', {
            imports: [IdsColorInput],
            componentProperties: { readonly: true },
        });
        const field = screen.getByRole('combobox', { name: 'Lorem' });
        await user.click(field);

        await rerender({ componentProperties: { readonly: false }, partialUpdate: true });

        expect(field.hasAttribute('aria-readonly')).toBe(false);
        expect(field.getAttribute('aria-expanded')).toBe('false');
    });

    it.each([{ state: 'readonly' }, { state: 'disabled' }])('does not reopen the panel after the field was $state for a while', async ({ state }) => {
        const user = userEvent.setup();
        const { rerender } = await render('<ids-color-input label="Lorem" [readonly]="readonly" [disabled]="disabled" />', {
            imports: [IdsColorInput],
            componentProperties: { readonly: false, disabled: false },
        });
        const field = screen.getByRole('combobox', { name: 'Lorem' });
        await user.click(field);
        expect(field.getAttribute('aria-expanded')).toBe('true');

        await rerender({ componentProperties: { [state]: true }, partialUpdate: true });
        await rerender({ componentProperties: { [state]: false }, partialUpdate: true });

        expect(field.getAttribute('aria-expanded')).toBe('false');
    });

    it.each([{ required: true }, { required: false }])('marks the field as required: $required', async ({ required }) => {
        await render('<ids-color-input label="Lorem" [required]="required" />', {
            imports: [IdsColorInput],
            componentProperties: { required },
        });

        expect(screen.getByRole<HTMLInputElement>('combobox', { name: 'Lorem' }).required).toBe(required);
    });

    it('uses the bound id for the field and its label', async () => {
        await render('<ids-color-input label="Lorem" id="ipsum" />', { imports: [IdsColorInput] });

        expect(screen.getByRole('combobox', { name: 'Lorem' }).id).toBe('ipsum');
    });

    it('keeps the label as the accessible name when it is hidden', async () => {
        await render('<ids-color-input label="Lorem" hideLabel />', { imports: [IdsColorInput] });

        expect(screen.getByRole('combobox', { name: 'Lorem' })).toBeTruthy();
    });

    it.each([
        { invalid: false, touched: true, disabled: false, readonly: false, showsError: false },
        { invalid: true, touched: false, disabled: false, readonly: false, showsError: false },
        { invalid: true, touched: true, disabled: false, readonly: false, showsError: true },
        { invalid: true, touched: true, disabled: true, readonly: false, showsError: false },
        { invalid: true, touched: true, disabled: false, readonly: true, showsError: false },
    ])(
        'shows the error: $showsError (invalid: $invalid, touched: $touched, disabled: $disabled, readonly: $readonly)',
        async ({ invalid, touched, disabled, readonly, showsError }) => {
            await render(
                `<ids-color-input label="Lorem" [invalid]="invalid" [touched]="touched" [disabled]="disabled" [readonly]="readonly">
                    <ids-error>Dolor sit</ids-error>
                </ids-color-input>`,
                { imports: [IdsColorInput, IdsError], componentProperties: { invalid, touched, disabled, readonly } },
            );

            const field = screen.getByRole('combobox', { name: 'Lorem' });
            const describedBy = field.getAttribute('aria-describedby');
            expect(field.getAttribute('aria-invalid')).toBe(showsError ? 'true' : null);
            expect(describedBy ? document.getElementById(describedBy)?.textContent.trim() : null).toBe(showsError ? 'Dolor sit' : null);
        },
    );

    describe('panel', () => {
        async function setup(initialColor: string): Promise<PanelSetup> {
            const user = userEvent.setup();
            const value = signal(initialColor);
            await render('<ids-color-input label="Lorem" [(value)]="value" /><button>Outside</button>', {
                imports: [IdsColorInput],
                componentProperties: { value },
            });
            const field = screen.getByRole<HTMLInputElement>('combobox', { name: 'Lorem' });
            return { user, value, field };
        }

        it('opens on a click in the field and takes focus', async () => {
            const { user, field } = await setup('#FF0000');

            await user.click(field);

            expect(screen.getByRole('dialog', { name: 'Choose color: Lorem' })).toBeTruthy();
            expect(field.getAttribute('aria-expanded')).toBe('true');
            expect(document.activeElement).toBe(screen.getByRole('slider', { name: 'Saturation' }));
        });

        it.each([{ key: '{Enter}' }, { key: ' ' }, { key: '{ArrowDown}' }])('opens with $key pressed in the field', async ({ key }) => {
            const { user, field } = await setup('#FF0000');
            await user.tab();

            await user.keyboard(key);

            expect(screen.getByRole('dialog', { name: 'Choose color: Lorem' })).toBeTruthy();
            expect(field.getAttribute('aria-expanded')).toBe('true');
        });

        it('closes on a second click in the field', async () => {
            const { user, field } = await setup('#FF0000');
            await user.click(field);

            await user.click(field);

            expect(field.getAttribute('aria-expanded')).toBe('false');
        });

        it('starts from white when the field is empty', async () => {
            const { user, field } = await setup('');

            await user.click(field);

            expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Hex code' }).value).toBe('#FFFFFF');
        });

        it('closes on Escape and returns focus to the field', async () => {
            const { user, field } = await setup('#FF0000');
            await user.click(field);

            await user.keyboard('{Escape}');

            expect(field.getAttribute('aria-expanded')).toBe('false');
            expect(document.activeElement).toBe(field);
        });

        it('closes on Escape pressed in the hex field of the panel', async () => {
            const { user, field } = await setup('#FF0000');
            await user.click(field);
            await user.click(screen.getByRole('textbox', { name: 'Hex code' }));

            await user.keyboard('{Escape}');

            expect(field.getAttribute('aria-expanded')).toBe('false');
        });

        it('closes on a click outside without taking focus back', async () => {
            const { user, field } = await setup('#FF0000');
            await user.click(field);
            const outside = screen.getByRole('button', { name: 'Outside' });

            await user.click(outside);

            expect(field.getAttribute('aria-expanded')).toBe('false');
            expect(document.activeElement).toBe(outside);
        });

        it.each([
            { keys: '{ArrowLeft}', slider: 'Saturation', expected: '#FF0303' },
            { keys: '{ArrowDown}', slider: 'Brightness', expected: '#FC0000' },
            { keys: '{Shift>}{ArrowDown}{/Shift}', slider: 'Brightness', expected: '#E60000' },
        ])('changes $slider with $keys and focuses its slider', async ({ keys, slider, expected }) => {
            const { user, value, field } = await setup('#FF0000');
            await user.click(field);

            await user.keyboard(keys);

            expect(value()).toBe(expected);
            expect(document.activeElement).toBe(screen.getByRole('slider', { name: slider }));
        });

        it('changes the hue and shows the new code in the field', async () => {
            const { user, value, field } = await setup('#FF0000');
            await user.click(field);

            fireEvent.input(screen.getByRole('slider', { name: 'Hue' }), { target: { value: '120' } });

            expect(value()).toBe('#00FF00');
            await waitFor(() => expect(field.value).toBe('#00FF00'));
        });

        it.each([
            { typed: '1af', expected: '#11AAFF' },
            { typed: 'lorem', expected: '#FF0000' },
        ])('shows $expected after typing "$typed" in the panel', async ({ typed, expected }) => {
            const { user, value, field } = await setup('#FF0000');
            await user.click(field);
            const code = screen.getByRole<HTMLInputElement>('textbox', { name: 'Hex code' });

            await user.clear(code);
            await user.type(code, typed);
            await user.tab();

            expect(value()).toBe(expected);
            expect(code.value).toBe(expected);
        });

        it('keeps the chosen hue when the color is black', async () => {
            const { user, value, field } = await setup('#000000');
            await user.click(field);
            const hue = screen.getByRole<HTMLInputElement>('slider', { name: 'Hue' });

            fireEvent.input(hue, { target: { value: '240' } });
            await user.keyboard('{ArrowUp}');

            expect(value()).toBe('#030303');
            expect(hue.value).toBe('240');
        });
    });
});
