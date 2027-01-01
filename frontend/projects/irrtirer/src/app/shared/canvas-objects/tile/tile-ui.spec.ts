import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { Vector } from 'active-canvas';
import { TileUi } from './tile-ui';

describe('TileUi', () => {
    it('shows the shortened id of the tile', async () => {
        const outline = [new Vector(0, 0), new Vector(1, 0), new Vector(0, 1)];

        await render(TileUi, { inputs: { tileId: 'a1b2c3d4-e5f6', outline, highlightStrength: 1, selectionStrength: 0 } });

        expect(screen.getByText('a1b2c3d4')).toBeTruthy();
    });
});
