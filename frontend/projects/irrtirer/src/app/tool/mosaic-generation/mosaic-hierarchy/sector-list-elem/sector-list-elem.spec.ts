import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Vector } from 'active-canvas';
import { faceSector } from '../../../../../test-data/sector.data';
import { tileMock } from '../../../../../test-data/tiles-set.data';
import { TileObject } from '../../../../shared/canvas-objects/tile/tile-object';
import { GeneratedSectorModel } from '../../mosaic-generation.interface';
import { SectorListElem } from './sector-list-elem';

describe('SectorListElem', () => {
    it('lists the generated tiles by the first 8 characters of their id', async () => {
        const user = userEvent.setup();
        const sector = new GeneratedSectorModel(faceSector);
        const tileObject = new TileObject(tileMock.vertices, tileMock.color, Vector.zero);
        sector.addSectionTiles([{ tileObject, tile: tileMock }]);
        await render('<app-sector-list-elem [sector]="sector" />', {
            imports: [SectorListElem],
            providers: [provideTranslateService({})],
            componentProperties: { sector },
        });

        await user.click(screen.getByRole('button', { name: faceSector.name }));

        expect(await screen.findByText('f7dbbcf0')).toBeTruthy();
    });
});
