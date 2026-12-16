import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { IdsProgress } from './progress';

describe('IdsProgress', () => {
    it('names the progress bar with the aria label', async () => {
        await render('<ids-progress ariaLabel="Lorem" [value]="0.4" />', { imports: [IdsProgress] });

        expect(screen.getByRole('progressbar', { name: 'Lorem' })).toBeTruthy();
    });

    it('exposes the value as a percentage within a 0-100 range', async () => {
        await render('<ids-progress ariaLabel="Lorem" [value]="0.4" />', { imports: [IdsProgress] });

        const bar = screen.getByRole('progressbar');
        expect([bar.getAttribute('aria-valuenow'), bar.getAttribute('aria-valuemin'), bar.getAttribute('aria-valuemax')]).toEqual(['40', '0', '100']);
    });

    it.each([
        { value: -0.1, expected: '0' },
        { value: 1.5, expected: '100' },
        { value: 0.07, expected: '7' },
    ])('exposes $value as $expected percent', async ({ value, expected }) => {
        await render('<ids-progress ariaLabel="Lorem" [value]="value" />', {
            imports: [IdsProgress],
            componentProperties: { value },
        });

        expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe(expected);
    });

    it.each([{ value: null }, { value: undefined }, { value: NaN }])('exposes no value for $value', async ({ value }) => {
        await render('<ids-progress ariaLabel="Lorem" [value]="value" />', {
            imports: [IdsProgress],
            componentProperties: { value },
        });

        expect(screen.getByRole('progressbar').hasAttribute('aria-valuenow')).toBe(false);
    });

    it('exposes no value without one', async () => {
        await render('<ids-progress ariaLabel="Lorem" />', { imports: [IdsProgress] });

        const bar = screen.getByRole('progressbar');
        expect([bar.getAttribute('aria-valuenow'), bar.getAttribute('aria-valuemin'), bar.getAttribute('aria-valuemax')]).toEqual([null, null, null]);
    });
});
