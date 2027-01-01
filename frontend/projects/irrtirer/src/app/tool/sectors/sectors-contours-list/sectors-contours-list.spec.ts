import { ComponentFixture } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { Vector } from 'active-canvas';
import { faceSector } from '../../../../test-data/sector.data';
import { SectorSchema } from '../../../core/models/mosaic-project.model';
import { SectorsEventBus } from '../sectors-event-bus';
import { SectorsContoursList } from './sectors-contours-list';

const otherSector: SectorSchema = { ...faceSector, id: 'other', name: 'Lorem' };

const initialState = {
    mosaicProject: { sectors: [faceSector, otherSector] },
};

describe('SectorsContoursList', () => {
    let fixture: ComponentFixture<SectorsContoursList>;
    let eventBus: SectorsEventBus;
    let selectedSector: SectorSchema | null | undefined;

    beforeEach(async () => {
        const view = await render(SectorsContoursList, {
            providers: [SectorsEventBus, provideMockStore({ initialState }), provideTranslateService({})],
        });

        fixture = view.fixture;
        eventBus = fixture.debugElement.injector.get(SectorsEventBus);
        eventBus.sectorListChange$.subscribe((change) => (selectedSector = change?.selectedSector));
    });

    async function clickSector({ name }: SectorSchema): Promise<void> {
        await userEvent.click(screen.getByText(name));
    }

    it('selects one sector at a time', async () => {
        await clickSector(faceSector);
        expect(selectedSector).toBe(faceSector);

        await clickSector(otherSector);
        expect(selectedSector).toBe(otherSector);
    });

    it('deselects the selected sector after another click on it', async () => {
        await clickSector(faceSector);

        await clickSector(faceSector);

        expect(selectedSector).toBeNull();
    });

    it('deselects the sector after a click on the canvas', async () => {
        await clickSector(faceSector);

        eventBus.emitCanvasClicked(Vector.zero);

        expect(selectedSector).toBeNull();
    });

    it('selects and deselects a sector with clicks on it on the canvas', () => {
        eventBus.emitSectorClicked(otherSector);
        expect(selectedSector).toBe(otherSector);

        eventBus.emitSectorClicked(otherSector);
        expect(selectedSector).toBeNull();
    });

    it('deselects the sector when the list is left', async () => {
        await clickSector(faceSector);

        fixture.destroy();

        expect(selectedSector).toBeUndefined();
    });
});
