import { afterNextRender, Directive, inject, signal } from '@angular/core';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IdsError } from 'irr-design-system/form';
import { IDS_OVERLAY_ANCHOR_HOST } from 'irr-design-system/internal';
import { IdsTextInput } from './text-input';

let overlayAnchor: HTMLElement | undefined;

@Directive({ selector: '[idsReadOverlayAnchor]' })
class ReadOverlayAnchor {
    constructor() {
        const host = inject(IDS_OVERLAY_ANCHOR_HOST, { self: true });
        afterNextRender(() => (overlayAnchor = host.overlayAnchor().nativeElement));
    }
}

describe('IdsTextInput', () => {
    it('gives library overlays the frame around the control, without the label and errors', async () => {
        await render(
            `<ids-text-input label="Lorem" invalid touched idsReadOverlayAnchor>
                <ids-error>Dolor sit</ids-error>
            </ids-text-input>`,
            { imports: [IdsTextInput, IdsError, ReadOverlayAnchor] },
        );

        expect(overlayAnchor?.contains(screen.getByRole('textbox', { name: 'Lorem' }))).toBe(true);
        expect(overlayAnchor?.contains(screen.getByText('Lorem'))).toBe(false);
        expect(overlayAnchor?.contains(screen.getByText('Dolor sit'))).toBe(false);
    });

    it('writes the typed text into the value', async () => {
        const user = userEvent.setup();
        const value = signal('');
        await render('<ids-text-input label="Lorem" [(value)]="value" />', {
            imports: [IdsTextInput],
            componentProperties: { value },
        });

        await user.type(screen.getByRole('textbox', { name: 'Lorem' }), 'ipsum');

        expect(value()).toBe('ipsum');
    });

    it('emits touch when the field loses focus', async () => {
        const user = userEvent.setup();
        const onTouch = vi.fn();
        await render('<ids-text-input label="Lorem" (touch)="onTouch()" />', {
            imports: [IdsTextInput],
            componentProperties: { onTouch },
        });

        await user.click(screen.getByRole('textbox', { name: 'Lorem' }));
        await user.tab();

        expect(onTouch).toHaveBeenCalledOnce();
    });

    it.each([{ disabled: true }, { disabled: false }])('disables the field: $disabled', async ({ disabled }) => {
        await render('<ids-text-input label="Lorem" [disabled]="disabled" />', {
            imports: [IdsTextInput],
            componentProperties: { disabled },
        });

        expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Lorem' }).disabled).toBe(disabled);
    });

    it('keeps a read-only field focusable but not editable', async () => {
        const user = userEvent.setup();
        const value = signal('ipsum');
        await render('<ids-text-input label="Lorem" readonly [(value)]="value" />', {
            imports: [IdsTextInput],
            componentProperties: { value },
        });
        const input = screen.getByRole('textbox', { name: 'Lorem' });

        await user.tab();
        await user.keyboard('dolor');

        expect(document.activeElement).toBe(input);
        expect(input.getAttribute('aria-readonly')).toBe('true');
        expect(value()).toBe('ipsum');
    });

    it.each([{ required: true }, { required: false }])('marks the field as required: $required', async ({ required }) => {
        await render('<ids-text-input label="Lorem" [required]="required" />', {
            imports: [IdsTextInput],
            componentProperties: { required },
        });

        expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Lorem' }).required).toBe(required);
    });

    it('uses the bound id for the field and its label', async () => {
        const { rerender } = await render('<ids-text-input label="Lorem" [id]="id" />', {
            imports: [IdsTextInput],
            componentProperties: { id: 'ipsum' },
        });

        await rerender({ componentProperties: { id: 'dolor' }, partialUpdate: true });

        expect(screen.getByRole('textbox', { name: 'Lorem' }).id).toBe('dolor');
    });

    it('keeps the label as the accessible name when it is hidden', async () => {
        await render('<ids-text-input label="Lorem" hideLabel />', { imports: [IdsTextInput] });

        expect(screen.getByRole('textbox', { name: 'Lorem' })).toBeTruthy();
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
                `<ids-text-input label="Lorem" [invalid]="invalid" [touched]="touched" [disabled]="disabled" [readonly]="readonly">
                    <ids-error>Dolor sit</ids-error>
                </ids-text-input>`,
                { imports: [IdsTextInput, IdsError], componentProperties: { invalid, touched, disabled, readonly } },
            );

            const input = screen.getByRole('textbox', { name: 'Lorem' });
            const describedBy = input.getAttribute('aria-describedby');
            expect(input.getAttribute('aria-invalid')).toBe(showsError ? 'true' : null);
            expect(screen.queryByText('Dolor sit') !== null).toBe(showsError);
            expect(describedBy ? document.getElementById(describedBy)?.textContent.trim() : null).toBe(showsError ? 'Dolor sit' : null);
        },
    );
});
