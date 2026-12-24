import { signal } from '@angular/core';
import { fireEvent, render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IdsSlider } from './slider';

describe('IdsSlider', () => {
    it('writes the slider position into the value as a number', async () => {
        const value = signal(10);
        await render('<ids-slider label="Lorem" [(value)]="value" />', {
            imports: [IdsSlider],
            componentProperties: { value },
        });

        fireEvent.input(screen.getByRole('slider', { name: 'Lorem' }), { target: { value: '15' } });

        expect(value()).toBe(15);
    });

    it('passes the range and step to the slider', async () => {
        await render('<ids-slider label="Lorem" [min]="1" [max]="4" [step]="1" [value]="3" />', { imports: [IdsSlider] });

        const slider = screen.getByRole<HTMLInputElement>('slider', { name: 'Lorem' });
        expect([slider.min, slider.max, slider.step, slider.value]).toEqual(['1', '4', '1', '3']);
    });

    it('shows a value above the native default maximum', async () => {
        await render('<ids-slider label="Lorem" [min]="0" [max]="360" [value]="200" />', { imports: [IdsSlider] });

        expect(screen.getByRole<HTMLInputElement>('slider', { name: 'Lorem' }).value).toBe('200');
    });

    it('stops anywhere in the range without a step', async () => {
        const value = signal(0);
        await render('<ids-slider label="Lorem" [max]="1" [(value)]="value" />', {
            imports: [IdsSlider],
            componentProperties: { value },
        });

        fireEvent.input(screen.getByRole('slider', { name: 'Lorem' }), { target: { value: '0.123' } });

        expect(value()).toBe(0.123);
    });

    it('emits touch on blur', async () => {
        const user = userEvent.setup();
        const onTouch = vi.fn();
        await render('<ids-slider label="Lorem" (touch)="onTouch()" />', {
            imports: [IdsSlider],
            componentProperties: { onTouch },
        });

        await user.click(screen.getByRole('slider', { name: 'Lorem' }));
        await user.tab();

        expect(onTouch).toHaveBeenCalledOnce();
    });

    it.each([{ disabled: true }, { disabled: false }])('disables the slider: $disabled', async ({ disabled }) => {
        await render('<ids-slider label="Lorem" [disabled]="disabled" />', {
            imports: [IdsSlider],
            componentProperties: { disabled },
        });

        expect(screen.getByRole<HTMLInputElement>('slider', { name: 'Lorem' }).disabled).toBe(disabled);
    });

    it('keeps a read-only slider focusable but not changeable', async () => {
        const user = userEvent.setup();
        const value = signal(10);
        await render('<ids-slider label="Lorem" readonly [(value)]="value" />', {
            imports: [IdsSlider],
            componentProperties: { value },
        });
        const slider = screen.getByRole<HTMLInputElement>('slider', { name: 'Lorem' });

        await user.tab();
        fireEvent.input(slider, { target: { value: '15' } });

        expect(document.activeElement).toBe(slider);
        expect(slider.getAttribute('aria-readonly')).toBe('true');
        expect(slider.value).toBe('10');
        expect(value()).toBe(10);
    });

    it.each([{ showValue: true }, { showValue: false }])('shows the value next to the label: $showValue', async ({ showValue }) => {
        await render('<ids-slider label="Lorem" [value]="42" [showValue]="showValue" />', {
            imports: [IdsSlider],
            componentProperties: { showValue },
        });

        expect(screen.queryByText('42') !== null).toBe(showValue);
    });

    it.each([
        { max: 4, step: 1, positions: ['0', '0.25', '0.5', '0.75', '1'] },
        { max: 10, step: 3, positions: ['0', '0.3', '0.6', '0.9'] },
    ])('places a tick at every step of 0-$max by $step', async ({ max, step, positions }) => {
        const { container } = await render('<ids-slider label="Lorem" [max]="max" [step]="step" showTicks />', {
            imports: [IdsSlider],
            componentProperties: { max, step },
        });

        const ticks = [...container.querySelectorAll<HTMLElement>('.ids-slider-tick')];
        expect(ticks.map((tick) => tick.style.getPropertyValue('--ids-slider-tick-position'))).toEqual(positions);
    });

    it('fills the ticks before the value and hides the tick under the thumb', async () => {
        const { container } = await render('<ids-slider label="Lorem" [max]="4" [step]="1" [value]="2" showTicks />', {
            imports: [IdsSlider],
        });

        const ticks = [...container.querySelectorAll<HTMLElement>('.ids-slider-tick')];
        expect(ticks.map((tick) => tick.hasAttribute('data-filled'))).toEqual([true, true, false, false, false]);
        expect(ticks.map((tick) => tick.style.visibility)).toEqual(['', '', 'hidden', '', '']);
    });

    it('renders no ticks without showTicks', async () => {
        const { container } = await render('<ids-slider label="Lorem" [max]="4" [step]="1" />', { imports: [IdsSlider] });

        expect(container.querySelectorAll('.ids-slider-tick')).toHaveLength(0);
    });

    it('uses the bound id for the slider and its label', async () => {
        await render('<ids-slider label="Lorem" id="ipsum" />', { imports: [IdsSlider] });

        expect(screen.getByRole('slider', { name: 'Lorem' }).id).toBe('ipsum');
    });

    it('keeps the label as the accessible name when it is hidden', async () => {
        await render('<ids-slider label="Lorem" hideLabel />', { imports: [IdsSlider] });

        expect(screen.getByRole('slider', { name: 'Lorem' })).toBeTruthy();
    });
});
