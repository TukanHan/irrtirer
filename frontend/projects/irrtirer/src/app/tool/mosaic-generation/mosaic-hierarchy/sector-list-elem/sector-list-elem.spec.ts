import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, RenderResult, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Vector } from 'active-canvas';
import { faceSector } from '../../../../../test-data/sector.data';
import { tileMock } from '../../../../../test-data/tiles-set.data';
import { TileObject } from '../../../../shared/canvas-objects/tile/tile-object';
import { TileSelection } from '../../../../shared/tile-selection/tile-selection';
import { GeneratedSectorModel, GeneratedTileModel } from '../../mosaic-generation.interface';
import { SectorListElem } from './sector-list-elem';

describe('SectorListElem', () => {
    const scrollIntoView = vi.fn();
    const onTilePreviewed = vi.fn<(tile: GeneratedTileModel) => void>();
    let sector: GeneratedSectorModel;

    beforeEach(() => {
        scrollIntoView.mockClear();
        onTilePreviewed.mockClear();
        Element.prototype.scrollIntoView = scrollIntoView;
        Element.prototype.getAnimations = vi.fn(() => []);
    });

    async function renderSector(): Promise<RenderResult<unknown>> {
        sector = new GeneratedSectorModel(faceSector);
        const tileObject = new TileObject(tileMock, Vector.zero);
        sector.addSectionTiles([{ tileObject, tile: tileMock }]);
        return render('<app-sector-list-elem [sector]="sector" (tilePreviewed)="onTilePreviewed($event)" />', {
            imports: [SectorListElem],
            providers: [TileSelection, provideTranslateService({})],
            componentProperties: { sector, onTilePreviewed },
        });
    }

    it('lists the generated tiles by the first 8 characters of their id', async () => {
        const user = userEvent.setup();
        await renderSector();

        await user.click(screen.getByRole('button', { name: faceSector.name }));

        expect(await screen.findByText('f7dbbcf0')).toBeTruthy();
    });

    it('selects and previews the clicked tile, and only clears the selection when it is clicked again', async () => {
        const user = userEvent.setup();
        await renderSector();
        const selection = TestBed.inject(TileSelection);
        await user.click(screen.getByRole('button', { name: faceSector.name }));

        await user.click(screen.getByText('f7dbbcf0'));
        expect(selection.selectedTileId()).toBe(tileMock.id);

        await user.click(screen.getByText('f7dbbcf0'));
        expect(selection.selectedTileId()).toBeNull();
        expect(onTilePreviewed).toHaveBeenCalledExactlyOnceWith(sector.tiles()[0]);
    });

    it('shows the hidden tiles of the sector when one of them is selected on the list', async () => {
        const user = userEvent.setup();
        await renderSector();
        sector.setTilesVisibility(false);
        await user.click(screen.getByRole('button', { name: faceSector.name }));

        await user.click(screen.getByText('f7dbbcf0'));

        expect(sector.areTilesVisible()).toBe(true);
    });

    it('expands and scrolls to the selected tile, and stays expanded when the selection is cleared', async () => {
        const { fixture } = await renderSector();
        const selection = TestBed.inject(TileSelection);
        const expandButton = screen.getByRole('button', { name: faceSector.name });
        expect(expandButton.getAttribute('aria-expanded')).toBe('false');

        selection.select(tileMock.id);
        await vi.waitFor(() => expect(scrollIntoView).toHaveBeenCalledOnce());
        const row = scrollIntoView.mock.contexts[0] as HTMLElement;
        expect(row.contains(screen.getByText('f7dbbcf0'))).toBe(true);
        expect(expandButton.getAttribute('aria-expanded')).toBe('true');

        selection.clear();
        await fixture.whenStable();
        expect(expandButton.getAttribute('aria-expanded')).toBe('true');
    });
});
