import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, RenderResult, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { beforeEach, describe, expect, it, MockInstance, vi } from 'vitest';
import { Bounds, Vector } from 'active-canvas';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { tilesSetMock } from '../../../test-data/tiles-set.data';
import { TileObject } from '../../shared/canvas-objects/tile/tile-object';
import { TileSelection } from '../../shared/tile-selection/tile-selection';
import { CanvasToolkit } from '../canvas-toolkit';
import { TileDetail } from './tile-detail/tile-detail';
import { layoutTilesSets } from './tiles-layout/tiles-sets-layout';
import { Tray } from './tray';

@Component({ template: `<button (click)="selection.toggle(tileId)">Select</button>` })
class Menu {
    protected readonly selection = inject(TileSelection);

    protected readonly tileId = tilesSetMock.tiles[1].id;
}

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

        return new TileObject(tile, position).getBounds().scaledBy(2);
    }

    function getMarkedAreas(setSelected: MockInstance<TileObject['setSelected']>): Bounds[] {
        const marks = new Map(setSelected.mock.contexts.map((tile, index) => [tile as TileObject, setSelected.mock.calls[index][0]]));
        const markedTiles = [...marks.keys()].filter((tile) => marks.get(tile));

        return markedTiles.map((tile) => tile.getBounds().scaledBy(2));
    }

    it('draws all the tiles and does not move the view', async () => {
        await renderTray('tray');

        const drawnTiles = vi.mocked(activeCanvas.addCanvasObject).mock.calls.filter(([object]) => object instanceof TileObject);
        expect(drawnTiles).toHaveLength(tilesSetMock.tiles.length);
        expect(activeCanvas.showArea).not.toHaveBeenCalled();
    });

    it('marks only the selected tile', async () => {
        const setSelected = vi.spyOn(TileObject.prototype, 'setSelected');
        const view = await renderTray('tray');
        setSelected.mockClear();

        await userEvent.click(screen.getByRole('button', { name: 'Select' }));
        await view.fixture.whenStable();

        expect(getMarkedAreas(setSelected)).toEqual([getPreviewedArea(tilesSetMock.tiles[1].id)]);
    });

    it('moves the mark to the tile whose details are opened and keeps it after returning to the list', async () => {
        const [{ id }] = tilesSetMock.tiles;
        const setSelected = vi.spyOn(TileObject.prototype, 'setSelected').mockClear();
        const { navigate, fixture } = await renderTray('tray');
        await userEvent.click(screen.getByRole('button', { name: 'Select' }));
        await fixture.whenStable();

        await navigate(`tray/tile/${id}`);
        await fixture.whenStable();
        expect(getMarkedAreas(setSelected)).toEqual([getPreviewedArea(id)]);

        await navigate('tray');
        await fixture.whenStable();
        expect(getMarkedAreas(setSelected)).toEqual([getPreviewedArea(id)]);
    });

    it('keeps the mark when an empty place on the canvas is clicked while the details are shown', async () => {
        const [{ id }] = tilesSetMock.tiles;
        const setSelected = vi.spyOn(TileObject.prototype, 'setSelected').mockClear();
        const { fixture } = await renderTray(`tray/tile/${id}`);

        activeCanvas.clicked.emit(Vector.zero);
        await fixture.whenStable();

        expect(getMarkedAreas(setSelected)).toEqual([getPreviewedArea(id)]);
    });

    it.each([
        { view: 'list', route: 'tray', expectedMarks: 1 },
        { view: 'details', route: `tray/tile/${tilesSetMock.tiles[0].id}`, expectedMarks: 0 },
    ])('marks $expectedMarks tiles after a click on one while the $view is shown', async ({ route, expectedMarks }) => {
        const setSelected = vi.spyOn(TileObject.prototype, 'setSelected');
        const view = await renderTray(route);
        const drawnObjects = vi.mocked(activeCanvas.addCanvasObject).mock.calls.map(([object]) => object);
        const tileObject = drawnObjects.find((object) => object instanceof TileObject)!;
        setSelected.mockClear();

        tileObject.onClick!(Vector.zero, activeCanvas.viewport());
        await view.fixture.whenStable();

        expect(setSelected.mock.calls.filter(([isSelected]) => isSelected)).toHaveLength(expectedMarks);
    });

    it('clears the selection when an empty place on the canvas is clicked', async () => {
        const view = await renderTray('tray');
        await userEvent.click(screen.getByRole('button', { name: 'Select' }));
        await view.fixture.whenStable();
        const setSelected = vi.spyOn(TileObject.prototype, 'setSelected').mockClear();

        activeCanvas.clicked.emit(Vector.zero);
        await view.fixture.whenStable();

        expect(setSelected.mock.calls).toEqual([[false], [false]]);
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
