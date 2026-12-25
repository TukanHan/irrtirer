import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RouterOutlet } from '@angular/router';
import { provideStore, Store } from '@ngrx/store';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IdsDialog } from 'irr-design-system/dialog';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { imageObjectMock } from '../../../test-data/image-object.data';
import { MosaicGenerationHubStub } from '../../../test-data/mosaic-generation-hub.stub';
import { faceSector } from '../../../test-data/sector.data';
import { tileMock, tilesSetMock } from '../../../test-data/tiles-set.data';
import { SectionGenerationResult } from '../../core/models/api/api.models';
import { Vector } from '../../core/models/math/vector.model';
import { MosaicProjectActions } from '../../core/state/mosaic-project/mosaic-project.actions';
import { mosaicProjectReducer } from '../../core/state/mosaic-project/mosaic-project.reducer';
import { TileObject } from '../../shared/canvas-objects/tile-object';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView } from '../tool-view.interface';
import { MosaicGeneration } from './mosaic-generation';
import { MosaicGenerationHub } from './mosaic-generation-hub';

const initialState = {
    mosaicProject: {
        sectors: [faceSector],
        tilesSets: [{ ...tilesSetMock, tiles: [tileMock] }],
        config: { base64Image: '', mosaicWidth: 100 },
    },
};

const generatedSection: SectionGenerationResult = {
    sectorId: faceSector.id,
    tilesTransforms: [{ tileId: tileMock.id, position: Vector.zero, angle: 0 }],
};

@Component({ template: '' })
class OtherView {}

describe('MosaicGeneration', () => {
    const user = userEvent.setup();
    let hub: MosaicGenerationHubStub;
    let isConfirmed: boolean;
    let navigate: (path: string) => Promise<boolean>;

    const findButton = (name: string): Promise<HTMLElement> => screen.findByRole('button', { name });

    const startGeneration = async (): Promise<void> => {
        await user.click(await findButton('tool.generation.generate'));
        await findButton('tool.generation.stop');
    };

    beforeEach(async () => {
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
            componentProperties: { onActivate: (view: ToolView | OtherView) => 'sectionEntered' in view && view.sectionEntered(activeCanvas, true) },
            providers: [
                provideStore({ mosaicProject: mosaicProjectReducer }, { initialState }),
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
        hub.sectionGenerated$.next(generatedSection);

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
        hub.sectionGenerated$.next(generatedSection);
        hub.generationFinished$.next();

        await user.click(await findButton('tool.generation.generateAgain'));

        expect(hub.restartConnection).toHaveBeenCalledTimes(starts);
    });

    it('goes on in the background and shows the result after coming back', async () => {
        await startGeneration();

        await navigate('other');
        hub.sectionGenerated$.next(generatedSection);
        hub.generationFinished$.next();
        await navigate('');

        expect(hub.stopConnection).not.toHaveBeenCalled();
        expect(await screen.findByText('tool.generation.progress.done')).toBeTruthy();
        expect(await findButton('tool.generation.generateAgain')).toBeTruthy();
        await vi.waitFor(() => expect(activeCanvas.addCanvasObject).toHaveBeenCalledWith(expect.any(TileObject)));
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
});
