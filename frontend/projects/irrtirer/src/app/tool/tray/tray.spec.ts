import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, RenderResult } from '@testing-library/angular';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Bounds } from 'active-canvas';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { tilesSetMock } from '../../../test-data/tiles-set.data';
import { TileObject } from '../../shared/canvas-objects/tile/tile-object';
import { CanvasToolkit } from '../canvas-toolkit';
import { TileDetail } from './tile-detail/tile-detail';
import { layoutTilesSets } from './tiles-layout/tiles-sets-layout';
import { Tray } from './tray';

@Component({ template: '' })
class Menu {}

const initialState = {
    mosaicProject: {
        tilesSets: [tilesSetMock],
    },
};

describe('Tray', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    async function renderTray(initialRoute: string): Promise<RenderResult<unknown>> {
        const view = await render('<router-outlet (activate)="onActivate($event)" />', {
            imports: [RouterOutlet],
            routes: [
                {
                    path: 'tray',
                    component: Tray,
                    children: [
                        { path: '', component: Menu },
                        { path: 'tile/:id', component: TileDetail },
                    ],
                },
            ],
            initialRoute,
            componentProperties: { onActivate: (tray: Tray) => tray.sectionEntered(activeCanvas) },
            providers: [provideMockStore({ initialState }), provideTranslateService({}), { provide: CanvasToolkit, useValue: {} }],
        });
        await view.fixture.whenStable();

        return view;
    }

    function getPreviewedArea(tileId: string): Bounds {
        const placedTiles = layoutTilesSets([tilesSetMock]).flatMap(({ tiles }) => tiles);
        const { tile, position } = placedTiles.find((placedTile) => placedTile.tile.id === tileId)!;

        return new TileObject(tile.vertices, tile.color, position).getBounds().scaledBy(2);
    }

    it('draws all the tiles and does not move the view', async () => {
        await renderTray('tray');

        const drawnTiles = vi.mocked(activeCanvas.addCanvasObject).mock.calls.filter(([object]) => object instanceof TileObject);
        expect(drawnTiles).toHaveLength(tilesSetMock.tiles.length);
        expect(activeCanvas.showArea).not.toHaveBeenCalled();
    });

    it.each(tilesSetMock.tiles)('travels to the place of tile $id when its preview is opened', async ({ id }) => {
        const { navigate } = await renderTray('tray');

        await navigate(`tray/tile/${id}`);

        expect(activeCanvas.showArea).toHaveBeenCalledExactlyOnceWith(getPreviewedArea(id));
    });

    it('travels to the tile when its preview is opened directly', async () => {
        const [{ id }] = tilesSetMock.tiles;

        await renderTray(`tray/tile/${id}`);

        expect(activeCanvas.showArea).toHaveBeenCalledExactlyOnceWith(getPreviewedArea(id));
    });

    it('does not move the view when the previewed tile does not exist', async () => {
        await renderTray('tray/tile/unknown');

        expect(activeCanvas.showArea).not.toHaveBeenCalled();
    });

    it('does not move the view when returning to the menu', async () => {
        const { navigate } = await renderTray(`tray/tile/${tilesSetMock.tiles[0].id}`);
        vi.mocked(activeCanvas.showArea).mockClear();

        await navigate('tray');

        expect(activeCanvas.showArea).not.toHaveBeenCalled();
    });
});
