import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RouterOutlet } from '@angular/router';
import { provideStore, Store } from '@ngrx/store';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Vector } from 'active-canvas';
import { IdsDialog } from 'irr-design-system/dialog';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { imageObjectMock } from '../../../test-data/image-object.data';
import { MosaicGenerationHubStub } from '../../../test-data/mosaic-generation-hub.stub';
import { singleTileProject, singleTileSection } from '../../../test-data/mosaic-generation.data';
import { faceSector } from '../../../test-data/sector.data';
import { tileMock } from '../../../test-data/tiles-set.data';
import { MosaicProjectActions } from '../../core/state/mosaic-project/mosaic-project.actions';
import { mosaicProjectReducer } from '../../core/state/mosaic-project/mosaic-project.reducer';
import { Layer } from '../../shared/canvas-objects/layer';
import { TileObject } from '../../shared/canvas-objects/tile/tile-object';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView } from '../tool-view.interface';
import { MosaicGeneration } from './mosaic-generation';
import { MosaicGenerationHub } from './mosaic-generation-hub';

@Component({ template: '' })
class OtherView {}

describe('MosaicGeneration', () => {
    const user = userEvent.setup();
    let hub: MosaicGenerationHubStub;
    let isConfirmed: boolean;
    let navigate: (path: string) => Promise<boolean>;

    const onActivate = (view: ToolView | OtherView): void => {
        if ('sectionEntered' in view) {
            view.sectionEntered(activeCanvas, true);
        }
    };

    const findButton = (name: string): Promise<HTMLElement> => screen.findByRole('button', { name });

    const startGeneration = async (): Promise<void> => {
        await user.click(await findButton('tool.generation.generate'));
        await findButton('tool.generation.stop');
    };

    const generateTile = async (): Promise<TileObject> => {
        await startGeneration();
        hub.sectionGenerated$.next(singleTileSection);
        await screen.findByText(tileMock.id.slice(0, 8));

        return getDrawnTile();
    };

    const getDrawnTile = (): TileObject => {
        const drawnObjects = vi.mocked(activeCanvas.addCanvasObject).mock.calls.map(([object]) => object);

        return drawnObjects.findLast((object) => object instanceof TileObject)!;
    };

    const clickTile = (tile: TileObject): void => tile.onClick!(Vector.zero, activeCanvas.viewport());

    const isSectorExpanded = async (): Promise<boolean> => {
        const expandButton = await findButton(faceSector.name);

        return expandButton.getAttribute('aria-expanded') === 'true';
    };

    beforeEach(async () => {
        Element.prototype.scrollIntoView = vi.fn();
        Element.prototype.getAnimations = vi.fn(() => []);
        vi.mocked(activeCanvas.addCanvasObject).mockClear();
        hub = new MosaicGenerationHubStub();
        isConfirmed = true;
        vi.spyOn(CanvasToolkit, 'createImageObject').mockResolvedValue(imageObjectMock);

        ({ navigate } = await render('<router-outlet (activate)="onActivate($event)" />', {
            imports: [RouterOutlet],
            routes: [
                { path: '', component: MosaicGeneration },
                { path: 'other', component: OtherView },
            ],
            componentProperties: { onActivate },
            providers: [
                provideStore({ mosaicProject: mosaicProjectReducer }, { initialState: { mosaicProject: singleTileProject } }),
                provideTranslateService({}),
                { provide: CanvasToolkit, useValue: {} },
                { provide: MosaicGenerationHub, useValue: hub },
                { provide: IdsDialog, useValue: { open: () => ({ closed: of(isConfirmed) }) } },
            ],
        }));
    });

    it('does not start the generation on its own', async () => {
        await findButton('tool.generation.generate');

        expect(hub.restartConnection).not.toHaveBeenCalled();
    });

    it('starts the generation on click', async () => {
        await startGeneration();

        expect(hub.initMosaicTriangulation).toHaveBeenCalledOnce();
    });

    it('keeps the generated tiles after a stop', async () => {
        await startGeneration();
        hub.sectionGenerated$.next(singleTileSection);

        await user.click(await findButton('tool.generation.stop'));

        expect(hub.stopConnection).toHaveBeenCalledOnce();
        expect(await findButton('tool.generation.generateAgain')).toBeTruthy();
        expect(screen.getByText('tool.generation.progress.stopped')).toBeTruthy();
        expect(screen.queryByText('tool.generation.sectorList.noTiles')).toBeNull();
    });

    it('offers another generation once finished', async () => {
        await startGeneration();

        hub.generationFinished$.next();

        expect(await findButton('tool.generation.generateAgain')).toBeTruthy();
    });

    it.each([
        { confirmed: true, starts: 2 },
        { confirmed: false, starts: 1 },
    ])('has started $starts times when generating again is confirmed: $confirmed', async ({ confirmed, starts }) => {
        isConfirmed = confirmed;
        await startGeneration();
        hub.sectionGenerated$.next(singleTileSection);
        hub.generationFinished$.next();

        await user.click(await findButton('tool.generation.generateAgain'));

        expect(hub.restartConnection).toHaveBeenCalledTimes(starts);
    });

    it('goes on in the background and shows the result after coming back', async () => {
        await startGeneration();

        await navigate('other');
        hub.sectionGenerated$.next(singleTileSection);
        hub.generationFinished$.next();
        await navigate('');

        expect(hub.stopConnection).not.toHaveBeenCalled();
        expect(await screen.findByText('tool.generation.progress.done')).toBeTruthy();
        expect(await findButton('tool.generation.generateAgain')).toBeTruthy();
        await vi.waitFor(() => expect(activeCanvas.addCanvasObject).toHaveBeenCalledWith(expect.any(TileObject), Layer.Tiles));
    });

    it('marks the clicked tile and expands its sector on the list', async () => {
        const tile = await generateTile();
        const setSelected = vi.spyOn(tile, 'setSelected');
        expect(await isSectorExpanded()).toBe(false);

        clickTile(tile);

        await vi.waitFor(() => expect(setSelected).toHaveBeenLastCalledWith(true));
        expect(await isSectorExpanded()).toBe(true);
    });

    it('marks the tile clicked on the list and travels to it', async () => {
        const tile = await generateTile();
        const setSelected = vi.spyOn(tile, 'setSelected');
        await user.click(await findButton(faceSector.name));

        await user.click(screen.getByText(tileMock.id.slice(0, 8)));

        await vi.waitFor(() => expect(setSelected).toHaveBeenLastCalledWith(true));
        expect(activeCanvas.showArea).toHaveBeenLastCalledWith(tile.getPreviewedArea());
    });

    it('shows the hidden tiles of the sector when one of them is clicked on the list', async () => {
        const tile = await generateTile();
        await user.click(await findButton('tool.generation.sectorList.hideTiles'));
        expect(tile.getVisibility()).toBe(false);
        await user.click(await findButton(faceSector.name));

        await user.click(screen.getByText(tileMock.id.slice(0, 8)));

        expect(tile.getVisibility()).toBe(true);
    });

    it('clears the mark when an empty place on the canvas is clicked', async () => {
        const tile = await generateTile();
        const setSelected = vi.spyOn(tile, 'setSelected');
        clickTile(tile);
        await vi.waitFor(() => expect(setSelected).toHaveBeenLastCalledWith(true));

        activeCanvas.clicked.emit(Vector.zero);

        await vi.waitFor(() => expect(setSelected).toHaveBeenLastCalledWith(false));
    });

    it('does not mark the tile placed again by another generation', async () => {
        const setSelected = vi.spyOn(TileObject.prototype, 'setSelected');
        clickTile(await generateTile());
        await vi.waitFor(() => expect(setSelected).toHaveBeenLastCalledWith(true));
        hub.generationFinished$.next();

        await user.click(await findButton('tool.generation.generateAgain'));
        setSelected.mockClear();
        hub.sectionGenerated$.next(singleTileSection);

        await vi.waitFor(() => expect(setSelected).toHaveBeenLastCalledWith(false));
    });

    it('tells that the project changed since the generation', async () => {
        await startGeneration();
        expect(screen.queryByText('tool.generation.progress.outdated')).toBeNull();

        TestBed.inject(Store).dispatch(MosaicProjectActions.mosaicWidthChanged({ width: 200 }));

        expect(await screen.findByText('tool.generation.progress.outdated')).toBeTruthy();
    });

    it('reports a server error and ends the generation', async () => {
        await startGeneration();

        hub.generationAbortedWithError$.next();

        expect(await screen.findByText('tool.generation.message.errorOnMosaicGeneration')).toBeTruthy();
        expect(await findButton('tool.generation.generateAgain')).toBeTruthy();
    });

    it('reports a failed connection', async () => {
        hub.restartConnection.mockRejectedValue(new Error());

        await user.click(await findButton('tool.generation.generate'));

        expect(await screen.findByText('tool.generation.message.errorOnServerConnection')).toBeTruthy();
    });

    it('shows the whole image at once when opened', async () => {
        await findButton('tool.generation.generate');

        expect(activeCanvas.showArea).toHaveBeenLastCalledWith(imageObjectMock.getBounds(), 'instant');
    });
});
