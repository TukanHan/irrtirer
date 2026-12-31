import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { tilesSetMock } from '../../../../../test-data/tiles-set.data';
import { TileModel } from '../../../../core/models/mosaic-project.model';
import { TileSelection } from '../../../../shared/tile-selection/tile-selection';
import { TrayEventBus } from '../../tray-event-bus';
import { TileListElem } from './tile-list-elem';

describe('TileListElem', () => {
    const user = userEvent.setup();
    const [firstTile, secondTile] = tilesSetMock.tiles;
    const scrollIntoView = vi.fn();
    const onTilePreviewed = vi.fn<(tile: TileModel) => void>();

    beforeEach(async () => {
        onTilePreviewed.mockClear();
        scrollIntoView.mockClear();
        Element.prototype.scrollIntoView = scrollIntoView;

        await render('<app-tile-list-elem [tile]="firstTile" /><app-tile-list-elem [tile]="secondTile" />', {
            imports: [TileListElem],
            providers: [TileSelection, TrayEventBus, provideTranslateService({})],
            componentProperties: { firstTile, secondTile },
        });
        TestBed.inject(TrayEventBus).tilePreviewed$.subscribe(onTilePreviewed);
    });

    function getTile({ id }: TileModel): HTMLElement {
        return screen.getByText(id.slice(0, 8));
    }

    function getSelectedTileId(): string | null {
        return TestBed.inject(TileSelection).selectedTileId();
    }

    it('selects the clicked tile and previews it', async () => {
        await user.click(getTile(firstTile));

        expect(getSelectedTileId()).toBe(firstTile.id);
        expect(onTilePreviewed).toHaveBeenCalledExactlyOnceWith(firstTile);
    });

    it('moves the selection to another clicked tile', async () => {
        await user.click(getTile(firstTile));

        await user.click(getTile(secondTile));

        expect(getSelectedTileId()).toBe(secondTile.id);
    });

    it('clears the selection without a preview when the selected tile is clicked again', async () => {
        await user.click(getTile(firstTile));
        onTilePreviewed.mockClear();

        await user.click(getTile(firstTile));

        expect(getSelectedTileId()).toBeNull();
        expect(onTilePreviewed).not.toHaveBeenCalled();
    });

    it('scrolls the list to the selected tile', async () => {
        TestBed.inject(TileSelection).toggle(secondTile.id);

        await vi.waitFor(() => expect(scrollIntoView).toHaveBeenCalledOnce());
        const row = scrollIntoView.mock.contexts[0] as HTMLElement;
        expect(row.contains(getTile(secondTile))).toBe(true);
    });

    it('does not select the tile when its menu is opened', async () => {
        const [menuButton] = screen.getAllByRole('button', { name: 'common.moreActions' });

        await user.click(menuButton);

        expect(getSelectedTileId()).toBeNull();
    });
});
