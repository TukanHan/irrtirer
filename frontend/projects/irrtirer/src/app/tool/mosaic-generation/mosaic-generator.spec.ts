import { TestBed } from '@angular/core/testing';
import { provideStore, Store } from '@ngrx/store';
import { provideTranslateService } from '@ngx-translate/core';
import { beforeEach, describe, expect, it } from 'vitest';
import { MosaicGenerationHubStub } from '../../../test-data/mosaic-generation-hub.stub';
import { faceSector } from '../../../test-data/sector.data';
import { tileMock, tilesSetMock } from '../../../test-data/tiles-set.data';
import { Vector } from '../../core/models/math/vector.model';
import { MosaicProjectModel } from '../../core/models/mosaic-project.model';
import { MosaicProjectActions } from '../../core/state/mosaic-project/mosaic-project.actions';
import { mosaicProjectReducer } from '../../core/state/mosaic-project/mosaic-project.reducer';
import { MosaicGenerationHub } from './mosaic-generation-hub';
import { MosaicGenerationState } from './mosaic-generation-state';
import { MosaicGenerator } from './mosaic-generator';

const project: MosaicProjectModel = {
    config: { base64Image: '', mosaicWidth: 100 },
    tilesSets: [{ ...tilesSetMock, tiles: [tileMock] }],
    sectors: [faceSector],
};

const otherSector = { ...faceSector, id: 'other-sector' };

describe('MosaicGenerator', () => {
    let hub: MosaicGenerationHubStub;
    let generator: MosaicGenerator;
    let state: MosaicGenerationState;
    let store: Store;

    const receiveTile = (): void =>
        hub.sectionGenerated$.next({
            sectorId: faceSector.id,
            tilesTransforms: [{ tileId: tileMock.id, position: Vector.zero, angle: 0 }],
        });

    const sectorsIds = (): string[] => state.getSectors().map((sector) => sector.schema.id);

    beforeEach(() => {
        hub = new MosaicGenerationHubStub();
        TestBed.configureTestingModule({
            providers: [
                provideStore({ mosaicProject: mosaicProjectReducer }, { initialState: { mosaicProject: project } }),
                provideTranslateService({}),
                { provide: MosaicGenerationHub, useValue: hub },
            ],
        });
        generator = TestBed.inject(MosaicGenerator);
        state = TestBed.inject(MosaicGenerationState);
        store = TestBed.inject(Store);
    });

    it('keeps placing the tiles it started with when they are removed from the project', () => {
        generator.start();
        store.dispatch(MosaicProjectActions.tilesSetRemoved({ removedTilesSet: project.tilesSets[0] }));

        receiveTile();

        expect(state.getGenerationSummary().tileCount).toBe(1);
    });

    it('loads the current sectors when there is no arrangement', () => {
        store.dispatch(MosaicProjectActions.sectorModified({ modifiedSector: otherSector }));

        generator.loadSectorsWhenEmpty();

        expect(sectorsIds()).toEqual([faceSector.id, otherSector.id]);
    });

    it('keeps the generated arrangement when the sectors change', () => {
        generator.start();
        receiveTile();
        hub.generationFinished$.next();
        store.dispatch(MosaicProjectActions.sectorModified({ modifiedSector: otherSector }));

        generator.loadSectorsWhenEmpty();

        expect(sectorsIds()).toEqual([faceSector.id]);
        expect(state.hasTiles()).toBe(true);
    });

    it.each([
        { change: 'saved without changes', modifiedSector: { ...faceSector, properties: { ...faceSector.properties } }, isOutdated: false },
        { change: 'changed', modifiedSector: { ...faceSector, properties: { ...faceSector.properties, tilesMargin: 0.5 } }, isOutdated: true },
    ])('is outdated: $isOutdated when a sector is $change after the start', ({ modifiedSector, isOutdated }) => {
        generator.start();

        store.dispatch(MosaicProjectActions.sectorModified({ modifiedSector }));

        expect(generator.isOutdated()).toBe(isOutdated);
    });

    it('is up to date again after another start', () => {
        generator.start();
        store.dispatch(MosaicProjectActions.mosaicWidthChanged({ width: 200 }));

        generator.start();

        expect(generator.isOutdated()).toBe(false);
    });

    it.each([
        { change: 'another project is opened', action: MosaicProjectActions.projectCreated({ project: { ...project, sectors: [otherSector] } }) },
        { change: 'the project is rejected', action: MosaicProjectActions.projectCanceled() },
    ])('stops and discards the arrangement when $change', ({ action }) => {
        generator.start();
        receiveTile();

        store.dispatch(action);

        expect(hub.stopConnection).toHaveBeenCalledOnce();
        expect(generator.progress()).toBeNull();
        expect(state.hasTiles()).toBe(false);
        expect(sectorsIds()).not.toContain(faceSector.id);
    });
});
