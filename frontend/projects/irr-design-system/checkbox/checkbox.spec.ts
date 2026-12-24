import { signal } from '@angular/core';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IdsCheckbox } from './checkbox';

describe('IdsCheckbox', () => {
    it.each([{ checked: true }, { checked: false }])('shows the checked state: $checked', async ({ checked }) => {
        await render('<ids-checkbox label="Lorem" [checked]="checked" />', {
            imports: [IdsCheckbox],
            componentProperties: { checked },
        });

        expect(screen.getByRole<HTMLInputElement>('checkbox', { name: 'Lorem' }).checked).toBe(checked);
    });

    it('toggles the checked state on click', async () => {
        const user = userEvent.setup();
        const checked = signal(false);
        await render('<ids-checkbox label="Lorem" [(checked)]="checked" />', {
            imports: [IdsCheckbox],
            componentProperties: { checked },
        });

        await user.click(screen.getByRole('checkbox', { name: 'Lorem' }));

        expect(checked()).toBe(true);
    });

    it('toggles the checked state on a click on the label', async () => {
        const user = userEvent.setup();
        const checked = signal(true);
        await render('<ids-checkbox label="Lorem" [(checked)]="checked" />', {
            imports: [IdsCheckbox],
            componentProperties: { checked },
        });

        await user.click(screen.getByText('Lorem'));

        expect(checked()).toBe(false);
    });

    it('toggles the checked state with Space', async () => {
        const user = userEvent.setup();
        const checked = signal(false);
        await render('<ids-checkbox label="Lorem" [(checked)]="checked" />', {
            imports: [IdsCheckbox],
            componentProperties: { checked },
        });

        await user.tab();
        await user.keyboard(' ');

        expect(checked()).toBe(true);
    });

    it('emits touch on blur', async () => {
        const user = userEvent.setup();
        const onTouch = vi.fn();
        await render('<ids-checkbox label="Lorem" (touch)="onTouch()" />', {
            imports: [IdsCheckbox],
            componentProperties: { onTouch },
        });

        await user.tab();
        await user.tab();

        expect(onTouch).toHaveBeenCalledOnce();
    });

    it.each([{ disabled: true }, { disabled: false }])('disables the checkbox: $disabled', async ({ disabled }) => {
        await render('<ids-checkbox label="Lorem" [disabled]="disabled" />', {
            imports: [IdsCheckbox],
            componentProperties: { disabled },
        });

        expect(screen.getByRole<HTMLInputElement>('checkbox', { name: 'Lorem' }).disabled).toBe(disabled);
    });

    it.each([{ checked: true }, { checked: false }])('keeps a read-only checkbox focusable but not changeable: $checked', async ({ checked }) => {
        const user = userEvent.setup();
        const value = signal(checked);
        await render('<ids-checkbox label="Lorem" readonly [(checked)]="value" />', {
            imports: [IdsCheckbox],
            componentProperties: { value },
        });
        const checkbox = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Lorem' });

        await user.tab();
        await user.keyboard(' ');
        await user.click(checkbox);
        await user.click(screen.getByText('Lorem'));

        expect(document.activeElement).toBe(checkbox);
        expect(checkbox.getAttribute('aria-readonly')).toBe('true');
        expect(checkbox.checked).toBe(checked);
        expect(value()).toBe(checked);
    });

    it('uses the bound id for the checkbox and its label', async () => {
        await render('<ids-checkbox label="Lorem" id="ipsum" />', { imports: [IdsCheckbox] });

        expect(screen.getByRole('checkbox', { name: 'Lorem' }).id).toBe('ipsum');
    });

    it('keeps the label as the accessible name when it is hidden', async () => {
        await render('<ids-checkbox label="Lorem" hideLabel />', { imports: [IdsCheckbox] });

        expect(screen.getByRole('checkbox', { name: 'Lorem' })).toBeTruthy();
    });
});
