import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { TileHighlight } from './tile-highlight';

describe('TileHighlight', () => {
    it('shows the shortened id of the tile', async () => {
        await render(TileHighlight, { inputs: { tileId: 'a1b2c3d4-e5f6', highlightStrength: 1, selectionStrength: 0 } });

        expect(screen.getByText('a1b2c3d4')).toBeTruthy();
    });
});
