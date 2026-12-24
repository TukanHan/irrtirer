import { afterNextRender, Directive, inject, signal } from '@angular/core';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { IdsError } from 'irr-design-system/form';
import { IDS_OVERLAY_ANCHOR_HOST } from 'irr-design-system/internal';
import { IdsNumberInput } from './number-input';

let overlayAnchor: HTMLElement | undefined;

@Directive({ selector: '[idsReadOverlayAnchor]' })
class ReadOverlayAnchor {
    constructor() {
        const host = inject(IDS_OVERLAY_ANCHOR_HOST, { self: true });
        afterNextRender(() => (overlayAnchor = host.overlayAnchor().nativeElement));
    }
}

describe('IdsNumberInput', () => {
    it('gives library overlays the frame around the control, without the label and errors', async () => {
        await render(
            `<ids-number-input label="Lorem" invalid touched idsReadOverlayAnchor>
                <ids-error>Dolor sit</ids-error>
            </ids-number-input>`,
            { imports: [IdsNumberInput, IdsError, ReadOverlayAnchor] },
        );

        expect(overlayAnchor?.contains(screen.getByRole('spinbutton', { name: 'Lorem' }))).toBe(true);
        expect(overlayAnchor?.contains(screen.getByText('Lorem'))).toBe(false);
        expect(overlayAnchor?.contains(screen.getByText('Dolor sit'))).toBe(false);
    });

    it('writes the typed number into the value as a number', async () => {
        const user = userEvent.setup();
        const value = signal<number | null>(null);
        await render('<ids-number-input label="Lorem" [(value)]="value" />', {
            imports: [IdsNumberInput],
            componentProperties: { value },
        });

        await user.type(screen.getByRole('spinbutton', { name: 'Lorem' }), '42');

        expect(value()).toBe(42);
    });

    it('writes null into the value when the field is cleared', async () => {
        const user = userEvent.setup();
        const value = signal<number | null>(7);
        await render('<ids-number-input label="Lorem" [(value)]="value" />', {
            imports: [IdsNumberInput],
            componentProperties: { value },
        });

        await user.clear(screen.getByRole('spinbutton', { name: 'Lorem' }));

        expect(value()).toBeNull();
    });

    it('steps the value with the arrows by the step', async () => {
        const user = userEvent.setup();
        const value = signal<number | null>(10);
        const { container } = await render('<ids-number-input label="Lorem" [step]="5" [(value)]="value" />', {
            imports: [IdsNumberInput],
            componentProperties: { value },
        });
        const [up, down] = Array.from(container.querySelectorAll<HTMLButtonElement>('.ids-number-input-step'));

        await user.click(up);
        expect(value()).toBe(15);

        await user.click(down);
        await user.click(down);
        expect(value()).toBe(5);
    });

    it.each([
        { value: 10, min: 10, max: 20, disabledArrow: 'down' },
        { value: 20, min: 10, max: 20, disabledArrow: 'up' },
        { value: 15, min: 10, max: 20, disabledArrow: null },
    ])('disables the arrow at the boundary: $disabledArrow (value: $value)', async ({ value, min, max, disabledArrow }) => {
        const { container } = await render('<ids-number-input label="Lorem" [value]="value" [min]="min" [max]="max" />', {
            imports: [IdsNumberInput],
            componentProperties: { value, min, max },
        });
        const [up, down] = Array.from(container.querySelectorAll<HTMLButtonElement>('.ids-number-input-step'));

        expect([up.disabled, down.disabled]).toEqual([disabledArrow === 'up', disabledArrow === 'down']);
    });

    it('keeps the arrows out of the tab order and the accessibility tree', async () => {
        const { container } = await render('<ids-number-input label="Lorem" />', { imports: [IdsNumberInput] });

        const arrows = Array.from(container.querySelectorAll('.ids-number-input-step'));
        expect(arrows.map((arrow) => [arrow.getAttribute('tabindex'), arrow.getAttribute('aria-hidden')])).toEqual([
            ['-1', 'true'],
            ['-1', 'true'],
        ]);
    });

    it.each([{ disabled: true }, { disabled: false }])('disables the field: $disabled', async ({ disabled }) => {
        await render('<ids-number-input label="Lorem" [disabled]="disabled" />', {
            imports: [IdsNumberInput],
            componentProperties: { disabled },
        });

        expect(screen.getByRole<HTMLInputElement>('spinbutton', { name: 'Lorem' }).disabled).toBe(disabled);
    });

    it('keeps a read-only field focusable but not editable', async () => {
        const user = userEvent.setup();
        const value = signal<number | null>(7);
        await render('<ids-number-input label="Lorem" readonly [(value)]="value" />', {
            imports: [IdsNumberInput],
            componentProperties: { value },
        });
        const input = screen.getByRole('spinbutton', { name: 'Lorem' });

        await user.tab();
        await user.keyboard('5');

        expect(document.activeElement).toBe(input);
        expect(input.getAttribute('aria-readonly')).toBe('true');
        expect(value()).toBe(7);
    });

    it.each([
        { readonly: true, arrows: 0 },
        { readonly: false, arrows: 2 },
    ])('shows $arrows arrows (readonly: $readonly)', async ({ readonly, arrows }) => {
        await render('<ids-number-input label="Lorem" [readonly]="readonly" />', {
            imports: [IdsNumberInput],
            componentProperties: { readonly },
        });

        expect(screen.queryAllByRole('button', { hidden: true })).toHaveLength(arrows);
    });

    it.each([{ required: true }, { required: false }])('marks the field as required: $required', async ({ required }) => {
        await render('<ids-number-input label="Lorem" [required]="required" />', {
            imports: [IdsNumberInput],
            componentProperties: { required },
        });

        expect(screen.getByRole<HTMLInputElement>('spinbutton', { name: 'Lorem' }).required).toBe(required);
    });

    it('uses the bound id for the field and its label', async () => {
        const { rerender } = await render('<ids-number-input label="Lorem" [id]="id" />', {
            imports: [IdsNumberInput],
            componentProperties: { id: 'ipsum' },
        });

        await rerender({ componentProperties: { id: 'dolor' }, partialUpdate: true });

        expect(screen.getByRole('spinbutton', { name: 'Lorem' }).id).toBe('dolor');
    });

    it('keeps the label as the accessible name when it is hidden', async () => {
        await render('<ids-number-input label="Lorem" hideLabel />', { imports: [IdsNumberInput] });

        expect(screen.getByRole('spinbutton', { name: 'Lorem' })).toBeTruthy();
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
                `<ids-number-input label="Lorem" [invalid]="invalid" [touched]="touched" [disabled]="disabled" [readonly]="readonly">
                    <ids-error>Dolor sit</ids-error>
                </ids-number-input>`,
                { imports: [IdsNumberInput, IdsError], componentProperties: { invalid, touched, disabled, readonly } },
            );

            const input = screen.getByRole('spinbutton', { name: 'Lorem' });
            const describedBy = input.getAttribute('aria-describedby');
            expect(input.getAttribute('aria-invalid')).toBe(showsError ? 'true' : null);
            expect(screen.queryByText('Dolor sit') !== null).toBe(showsError);
            expect(describedBy ? document.getElementById(describedBy)?.textContent.trim() : null).toBe(showsError ? 'Dolor sit' : null);
        },
    );
});
