import { provideTranslateService } from '@ngx-translate/core';
import { fireEvent, render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { ColorSelectionPanel } from './color-selection-panel';

describe('ColorSelectionPanel', () => {
    async function setup(): Promise<void> {
        await render('<app-color-selection-panel color="#ff0000" />', {
            imports: [ColorSelectionPanel],
            providers: [provideTranslateService({})],
        });
    }

    it('shows the hue of the given color on the hue slider', async () => {
        await setup();

        const slider = screen.getByRole<HTMLInputElement>('slider', { name: 'common.colorPicker.hue' });
        expect(slider.valueAsNumber).toBe(0);
    });

    it('updates the hex code when the hue changes', async () => {
        await setup();

        fireEvent.input(screen.getByRole('slider', { name: 'common.colorPicker.hue' }), { target: { value: String(1 / 3) } });

        expect(await screen.findByDisplayValue('#00FF00')).toBeTruthy();
    });
});
