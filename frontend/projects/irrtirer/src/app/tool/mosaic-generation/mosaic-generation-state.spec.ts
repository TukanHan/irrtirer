import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { faceSector } from '../../../test-data/sector.data';
import { MosaicGenerationState } from './mosaic-generation-state';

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

        it('should point to the current sector by its position', () => {
            service.addSectionTilesObjects(faceSector.id, []);
            service.addSectionTilesObjects(faceSector.id, []);
            service.addSectionTilesObjects(faceSector.id, []);
            service.addSectionTilesObjects(secondSector.id, []);

            const progress = service.getGenerationProgress(secondSector.id);

            expect(progress).toEqual({ type: 'progress', sectorName: 'Niebo', sectorNumber: 2, sectorCount: 2, fraction: 1 });
        });
    });
});
