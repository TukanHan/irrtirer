import { RouterOutlet } from '@angular/router';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { Vector } from 'active-canvas';
import { TilesSet } from '../../../core/models/mosaic-project.model';
import { selectTilesSets } from '../../../core/state/mosaic-project/mosaic-project.selectors';
import { TileSelection } from '../../../shared/tile-selection/tile-selection';
import { TrayEventBus } from '../tray-event-bus';
import { TileDetail } from './tile-detail';

const tilesSet: TilesSet = {
    id: 'set-1',
    name: 'Lorem',
    source: 'generated',
    tiles: [{ id: 'tile-1', color: '#336699', vertices: [new Vector(-1, -0.5), new Vector(2.25, -0.5), new Vector(0, 1)] }],
};

async function renderTileDetail(tileId: string): Promise<void> {
    await render('<router-outlet />', {
        imports: [RouterOutlet],
        routes: [{ path: ':id', component: TileDetail }],
        initialRoute: tileId,
        providers: [
            TileSelection,
            TrayEventBus,
            provideMockStore({ selectors: [{ selector: selectTilesSets, value: [tilesSet] }] }),
            provideTranslateService({}),
        ],
    });
}

describe('TileDetail', () => {
    it('shows the width and height of the tile', async () => {
        await renderTileDetail('tile-1');

        const size = await screen.findByLabelText<HTMLInputElement>('tool.tiles.details.tileSize');
        expect(size.value).toBe('3.25 x 1.50 cm');
    });

    it('shows a message when the tile does not exist', async () => {
        await renderTileDetail('unknown');

        expect(await screen.findByText('tool.tiles.details.tileNoExist')).toBeTruthy();
    });
});
