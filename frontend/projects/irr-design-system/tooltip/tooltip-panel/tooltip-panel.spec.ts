import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { IdsTooltipPanel } from './tooltip-panel';

describe('IdsTooltipPanel', () => {
    it('shows the current text', async () => {
        const { fixture, rerender } = await render('<ids-tooltip-panel [text]="text" />', {
            imports: [IdsTooltipPanel],
            componentProperties: { text: 'Lorem ipsum' },
        });
        const panel = screen.getByText('Lorem ipsum');

        await rerender({ componentProperties: { text: 'Sit amet' } });
        await fixture.whenStable();

        expect(panel.textContent.trim()).toBe('Sit amet');
    });

    it('is plain text for assistive technology', async () => {
        await render('<ids-tooltip-panel text="Lorem ipsum" />', { imports: [IdsTooltipPanel] });

        expect(screen.getByText('Lorem ipsum')).not.toBeNull();
        expect(screen.queryByRole('tooltip')).toBeNull();
    });
});
