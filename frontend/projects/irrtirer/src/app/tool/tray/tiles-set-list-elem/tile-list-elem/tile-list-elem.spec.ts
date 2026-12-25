import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { tileMock } from '../../../../../test-data/tiles-set.data';
import { TileListElem } from './tile-list-elem';

describe('TileListElem', () => {
    it('shows only the first 8 characters of the tile id', async () => {
        await render('<app-tile-list-elem [tile]="tile" />', {
            imports: [TileListElem],
            providers: [provideTranslateService({})],
            componentProperties: { tile: tileMock },
        });

        expect(screen.getByText('f7dbbcf0')).toBeTruthy();
    });
});
