import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Vector } from 'active-canvas';
import { faceSector } from '../../../../../test-data/sector.data';
import { tileMock } from '../../../../../test-data/tiles-set.data';
import { TileObject } from '../../../../shared/canvas-objects/tile/tile-object';
import { TileSelection } from '../../../../shared/tile-selection/tile-selection';
import { GeneratedSectorModel } from '../../mosaic-generation.interface';
import { SectorListElem } from './sector-list-elem';

describe('SectorListElem', () => {
    async function renderSector(sector: GeneratedSectorModel): Promise<void> {
        await render('<app-sector-list-elem [sector]="sector" />', {
            imports: [SectorListElem],
            providers: [TileSelection, provideTranslateService({})],
            componentProperties: { sector },
        });
    }

    it('lists the tiles as they are generated', async () => {
        const sector = new GeneratedSectorModel(faceSector);
        await renderSector(sector);
        expect(screen.getByText('tool.generation.sectorList.noTiles')).toBeTruthy();

        sector.addSectionTiles([{ tileObject: new TileObject(tileMock, Vector.zero), tile: tileMock }]);

        expect(await screen.findByText('f7dbbcf0')).toBeTruthy();
        expect(screen.queryByText('tool.generation.sectorList.noTiles')).toBeNull();
    });

    it('hides and shows its tiles', async () => {
        const user = userEvent.setup();
        const sector = new GeneratedSectorModel(faceSector);
        await renderSector(sector);

        await user.click(screen.getByRole('button', { name: 'tool.generation.sectorList.hideTiles' }));
        expect(sector.areTilesVisible()).toBe(false);

        await user.click(await screen.findByRole('button', { name: 'tool.generation.sectorList.showTiles' }));
        expect(sector.areTilesVisible()).toBe(true);
    });
});
