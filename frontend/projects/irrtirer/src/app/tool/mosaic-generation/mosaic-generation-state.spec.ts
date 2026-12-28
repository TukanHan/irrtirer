import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Vector } from 'active-canvas';
import { faceSector } from '../../../test-data/sector.data';
import { tileMock } from '../../../test-data/tiles-set.data';
import { TileObject } from '../../shared/canvas-objects/tile/tile-object';
import { MosaicGenerationState } from './mosaic-generation-state';
import { GeneratedTileModel } from './mosaic-generation.interface';

const skySector = { ...faceSector, id: 'sky-sector', name: 'Niebo' };

describe('MosaicGenerationState', () => {
    let state: MosaicGenerationState;

    const createTile = (): GeneratedTileModel => ({
        tileObject: new TileObject(tileMock.vertices, tileMock.color, Vector.zero),
        tile: tileMock,
    });

    beforeEach(() => {
        state = TestBed.inject(MosaicGenerationState);
        state.initGeneratedSectorsData([faceSector, skySector]);
    });

    describe('getGenerationProgress', () => {
        beforeEach(() => {
            const [face, sky] = state.sectors();
            face.sectionCount = 3;
            sky.sectionCount = 1;
        });

        it('should number sectors in generation order, from the last one', () => {
            state.addSectionTiles(skySector.id, []);

            const progress = state.getGenerationProgress(skySector.id);

            expect(progress).toEqual({ type: 'progress', sectorName: 'Niebo', sectorNumber: 1, sectorCount: 2, fraction: 0.25 });
        });

        it('should count generated sections of all sectors', () => {
            state.addSectionTiles(skySector.id, []);
            state.addSectionTiles(faceSector.id, []);

            const progress = state.getGenerationProgress(faceSector.id);

            expect(progress).toEqual({ type: 'progress', sectorName: 'Twarz', sectorNumber: 2, sectorCount: 2, fraction: 0.5 });
        });
    });

    describe('getGenerationSummary', () => {
        it('should count tiles of all sectors', () => {
            state.addSectionTiles(faceSector.id, [createTile(), createTile()]);
            state.addSectionTiles(faceSector.id, [createTile()]);
            state.addSectionTiles(skySector.id, [createTile()]);

            expect(state.getGenerationSummary()).toEqual({ tileCount: 4, sectorCount: 2 });
        });

        it('should count only the sectors with generated sections', () => {
            state.addSectionTiles(skySector.id, [createTile()]);

            expect(state.getGenerationSummary()).toEqual({ tileCount: 1, sectorCount: 1 });
        });
    });

    it('should keep the tiles of a sector hidden when new ones arrive', () => {
        const [face] = state.sectors();
        const tile = createTile();
        face.setTilesVisibility(false);

        state.addSectionTiles(faceSector.id, [tile]);

        expect(tile.tileObject.getVisibility()).toBe(false);
    });
});
