import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { TileLabel } from './tile-label';

describe('TileLabel', () => {
    it('shows the shortened id of the tile', async () => {
        await render(TileLabel, { inputs: { tileId: 'a1b2c3d4-e5f6' } });

        expect(screen.getByText('a1b2c3d4')).toBeTruthy();
    });
});
