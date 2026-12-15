import { signal, WritableSignal } from '@angular/core';
import { fireEvent, render, screen, waitFor } from '@testing-library/angular';
import userEvent, { UserEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IdsError } from 'irr-design-system/form';
import { IdsColorInput } from './color-input';

interface PanelSetup {
    user: UserEvent;
    value: WritableSignal<string>;
    swatch: HTMLElement;
}

describe('IdsColorInput', () => {
    it.each([
        { typed: '#ff0000', expected: '#FF0000', case: 'a full code' },
        { typed: '1af', expected: '#11AAFF', case: 'a short code without #' },
        { typed: 'lorem', expected: '#2C96D3', case: 'an incorrect code, keeping the last color' },
    ])('applies $case on blur', async ({ typed, expected }) => {
        const user = userEvent.setup();
        const value = signal('#2C96D3');
        await render('<ids-color-input label="Lorem" [(value)]="value" />', {
            imports: [IdsColorInput],
            componentProperties: { value },
        });
        const field = screen.getByRole<HTMLInputElement>('textbox', { name: 'Lorem' });

        await user.clear(field);
        await user.type(field, typed);
        await user.tab();

        expect(value()).toBe(expected);
        expect(field.value).toBe(expected);
    });

    it('keeps the value while a code is being typed', async () => {
        const user = userEvent.setup();
        const value = signal('');
        await render('<ids-color-input label="Lorem" [(value)]="value" />', {
            imports: [IdsColorInput],
            componentProperties: { value },
        });

        await user.type(screen.getByRole('textbox', { name: 'Lorem' }), '#1af');

        expect(value()).toBe('');
    });

    it('writes an empty value when the field is cleared', async () => {
        const user = userEvent.setup();
        const value = signal('#2C96D3');
        await render('<ids-color-input label="Lorem" [(value)]="value" />', {
            imports: [IdsColorInput],
            componentProperties: { value },
        });

        await user.clear(screen.getByRole('textbox', { name: 'Lorem' }));
        await user.tab();

        expect(value()).toBe('');
    });

    it('emits touch on blur', async () => {
        const user = userEvent.setup();
        const onTouch = vi.fn();
        await render('<ids-color-input label="Lorem" (touch)="onTouch()" />', {
            imports: [IdsColorInput],
            componentProperties: { onTouch },
        });

        await user.click(screen.getByRole('textbox', { name: 'Lorem' }));
        await user.tab();

        expect(onTouch).toHaveBeenCalledOnce();
    });

    it.each([{ disabled: true }, { disabled: false }])('disables the field: $disabled', async ({ disabled }) => {
        await render('<ids-color-input label="Lorem" [disabled]="disabled" />', {
            imports: [IdsColorInput],
            componentProperties: { disabled },
        });

        expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Lorem' }).disabled).toBe(disabled);
    });

    it.each([{ required: true }, { required: false }])('marks the field as required: $required', async ({ required }) => {
        await render('<ids-color-input label="Lorem" [required]="required" />', {
            imports: [IdsColorInput],
            componentProperties: { required },
        });

        expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Lorem' }).required).toBe(required);
    });

    it('uses the bound id for the field and its label', async () => {
        await render('<ids-color-input label="Lorem" id="ipsum" />', { imports: [IdsColorInput] });

        expect(screen.getByRole('textbox', { name: 'Lorem' }).id).toBe('ipsum');
    });

    it('keeps the label as the accessible name when it is hidden', async () => {
        await render('<ids-color-input label="Lorem" hideLabel />', { imports: [IdsColorInput] });

        expect(screen.getByRole('textbox', { name: 'Lorem' })).toBeTruthy();
    });

    it.each([
        { invalid: false, touched: true, disabled: false, showsError: false },
        { invalid: true, touched: false, disabled: false, showsError: false },
        { invalid: true, touched: true, disabled: false, showsError: true },
        { invalid: true, touched: true, disabled: true, showsError: false },
    ])(
        'shows the error: $showsError (invalid: $invalid, touched: $touched, disabled: $disabled)',
        async ({ invalid, touched, disabled, showsError }) => {
            await render(
                `<ids-color-input label="Lorem" [invalid]="invalid" [touched]="touched" [disabled]="disabled">
                    <ids-error>Dolor sit</ids-error>
                </ids-color-input>`,
                { imports: [IdsColorInput, IdsError], componentProperties: { invalid, touched, disabled } },
            );

            const field = screen.getByRole('textbox', { name: 'Lorem' });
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
            const swatch = screen.getByRole('button', { name: 'Choose color: Lorem' });
            return { user, value, swatch };
        }

        it('opens from the swatch and takes focus', async () => {
            const { user, swatch } = await setup('#FF0000');

            await user.click(swatch);

            expect(screen.getByRole('dialog', { name: 'Choose color: Lorem' })).toBeTruthy();
            expect(swatch.getAttribute('aria-expanded')).toBe('true');
            expect(document.activeElement).toBe(screen.getByRole('slider', { name: 'Saturation' }));
        });

        it('closes on Escape and returns focus to the swatch', async () => {
            const { user, swatch } = await setup('#FF0000');
            await user.click(swatch);

            await user.keyboard('{Escape}');

            expect(swatch.getAttribute('aria-expanded')).toBe('false');
            expect(document.activeElement).toBe(swatch);
        });

        it('closes on Escape pressed in the hex field', async () => {
            const { user, swatch } = await setup('#FF0000');
            await user.click(swatch);
            await user.click(screen.getByRole('textbox', { name: 'Lorem' }));

            await user.keyboard('{Escape}');

            expect(swatch.getAttribute('aria-expanded')).toBe('false');
        });

        it('closes on a click outside without taking focus back', async () => {
            const { user, swatch } = await setup('#FF0000');
            await user.click(swatch);
            const outside = screen.getByRole('button', { name: 'Outside' });

            await user.click(outside);

            expect(swatch.getAttribute('aria-expanded')).toBe('false');
            expect(document.activeElement).toBe(outside);
        });

        it.each([
            { keys: '{ArrowLeft}', slider: 'Saturation', expected: '#FF0303' },
            { keys: '{ArrowDown}', slider: 'Brightness', expected: '#FC0000' },
            { keys: '{Shift>}{ArrowDown}{/Shift}', slider: 'Brightness', expected: '#E60000' },
        ])('changes $slider with $keys and focuses its slider', async ({ keys, slider, expected }) => {
            const { user, value, swatch } = await setup('#FF0000');
            await user.click(swatch);

            await user.keyboard(keys);

            expect(value()).toBe(expected);
            expect(document.activeElement).toBe(screen.getByRole('slider', { name: slider }));
        });

        it('changes the hue and shows the new code in the field', async () => {
            const { user, value, swatch } = await setup('#FF0000');
            await user.click(swatch);

            fireEvent.input(screen.getByRole('slider', { name: 'Hue' }), { target: { value: '120' } });

            expect(value()).toBe('#00FF00');
            await waitFor(() => expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Lorem' }).value).toBe('#00FF00'));
        });

        it.each([
            { typed: '1af', expected: '#11AAFF' },
            { typed: 'lorem', expected: '#FF0000' },
        ])('shows $expected after typing "$typed" in the panel', async ({ typed, expected }) => {
            const { user, value, swatch } = await setup('#FF0000');
            await user.click(swatch);
            const code = screen.getByRole<HTMLInputElement>('textbox', { name: 'Hex code' });

            await user.clear(code);
            await user.type(code, typed);
            await user.tab();

            expect(value()).toBe(expected);
            expect(code.value).toBe(expected);
        });

        it('keeps the chosen hue when the color is black', async () => {
            const { user, value, swatch } = await setup('#000000');
            await user.click(swatch);
            const hue = screen.getByRole<HTMLInputElement>('slider', { name: 'Hue' });

            fireEvent.input(hue, { target: { value: '240' } });
            await user.keyboard('{ArrowUp}');

            expect(value()).toBe('#030303');
            expect(hue.value).toBe('240');
        });
    });
});
