import { RouterOutlet } from '@angular/router';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { of, Subject } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IdsDialog } from 'irr-design-system/dialog';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { imageObjectMock } from '../../../test-data/image-object.data';
import { faceSector } from '../../../test-data/sector.data';
import { tileMock, tilesSetMock } from '../../../test-data/tiles-set.data';
import { SectionGenerationResult, SectorTriangulationMeshPartsModel } from '../../core/models/api/api.models';
import { Vector } from '../../core/models/math/vector.model';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView } from '../tool-view.interface';
import { MosaicGeneration } from './mosaic-generation';
import { MosaicGenerationHub } from './mosaic-generation-hub';

const initialState = {
    mosaicProject: {
        sectors: [faceSector],
        tilesSets: [{ ...tilesSetMock, tiles: [tileMock] }],
        config: {},
    },
};

const generatedSection: SectionGenerationResult = {
    sectorId: faceSector.id,
    tilesTransforms: [{ tileId: tileMock.id, position: Vector.zero, angle: 0 }],
};

class HubStub {
    public readonly sectionsMeshReceived$ = new Subject<SectorTriangulationMeshPartsModel[]>();
    public readonly sectionGenerated$ = new Subject<SectionGenerationResult>();
    public readonly generationFinished$ = new Subject<void>();
    public readonly generationAbortedWithError$ = new Subject<void>();
    public readonly restartConnection = vi.fn(() => Promise.resolve());
    public readonly stopConnection = vi.fn(() => Promise.resolve());
    public readonly initMosaicTriangulation = vi.fn(() => Promise.resolve());
    public readonly startLongRunningTask = vi.fn(() => Promise.resolve());
}

describe('MosaicGeneration', () => {
    const user = userEvent.setup();
    let hub: HubStub;
    let isConfirmed: boolean;

    const findButton = (name: string): Promise<HTMLElement> => screen.findByRole('button', { name });

    const startGeneration = async (): Promise<void> => {
        await user.click(await findButton('tool.generation.generate'));
        await findButton('tool.generation.stop');
    };

    beforeEach(async () => {
        hub = new HubStub();
        isConfirmed = true;
        vi.spyOn(CanvasToolkit, 'createImageObject').mockResolvedValue(imageObjectMock);

        await render('<router-outlet (activate)="onActivate($event)" />', {
            imports: [RouterOutlet],
            routes: [{ path: '', component: MosaicGeneration }],
            componentProperties: { onActivate: (view: ToolView) => view.sectionEntered(activeCanvas, true) },
            providers: [
                provideMockStore({ initialState }),
                provideTranslateService({}),
                { provide: CanvasToolkit, useValue: {} },
                { provide: MosaicGenerationHub, useValue: hub },
                { provide: IdsDialog, useValue: { open: () => ({ closed: of(isConfirmed) }) } },
            ],
        });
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
