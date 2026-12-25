import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';
import { faceSector } from '../../../test-data/sector.data';
import { MosaicGenerationState } from './mosaic-generation-state';
import { GeneratedTileModel } from './mosaic-generation.interface';

describe('MosaicGenerationState', () => {
    let service: MosaicGenerationState;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [MosaicGenerationState],
        });
        service = TestBed.inject(MosaicGenerationState);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should give the sectors to a subscriber that comes after they were set', async () => {
        service.initGeneratedSectorsData([faceSector]);

        const sectors = await firstValueFrom(service.sectors$);

        expect(sectors.map((sector) => sector.schema)).toEqual([faceSector]);
    });

    describe('getGenerationProgress', () => {
        const secondSector = { ...faceSector, id: 'second-sector', name: 'Niebo' };

        beforeEach(() => {
            service.initGeneratedSectorsData([faceSector, secondSector]);
            service.getSectorById(faceSector.id).countOfSections = 3;
            service.getSectorById(secondSector.id).countOfSections = 1;
        });

        it('should count generated sections of all sectors', () => {
            service.addSectionTilesObjects(faceSector.id, []);

            const progress = service.getGenerationProgress(faceSector.id);

            expect(progress.fraction).toBe(0.25);
        });

        it('should number sectors in generation order, from the last one', () => {
            service.addSectionTilesObjects(secondSector.id, []);

            const progress = service.getGenerationProgress(secondSector.id);

            expect(progress).toEqual({ type: 'progress', sectorName: 'Niebo', sectorNumber: 1, sectorCount: 2, fraction: 0.25 });
        });

        it('should number the first sector last', () => {
            service.addSectionTilesObjects(secondSector.id, []);
            service.addSectionTilesObjects(faceSector.id, []);

            const progress = service.getGenerationProgress(faceSector.id);

            expect(progress.sectorNumber).toBe(2);
        });
    });

    describe('getGenerationSummary', () => {
        const tilesOf = (count: number): GeneratedTileModel[] => Array.from({ length: count }, () => ({}) as GeneratedTileModel);

        it('should count tiles of all sectors', () => {
            const secondSector = { ...faceSector, id: 'second-sector', name: 'Niebo' };
            service.initGeneratedSectorsData([faceSector, secondSector]);
            service.getSectorById(faceSector.id).sections.push({ tiles: tilesOf(2) }, { tiles: tilesOf(1) });
            service.getSectorById(secondSector.id).sections.push({ tiles: tilesOf(1) });

            expect(service.getGenerationSummary()).toEqual({ tileCount: 4, sectorCount: 2 });
        });

        it('should count only the sectors with generated sections', () => {
            const secondSector = { ...faceSector, id: 'second-sector', name: 'Niebo' };
            service.initGeneratedSectorsData([faceSector, secondSector]);
            service.getSectorById(secondSector.id).sections.push({ tiles: tilesOf(2) });

            expect(service.getGenerationSummary()).toEqual({ tileCount: 2, sectorCount: 1 });
        });
    });
});
