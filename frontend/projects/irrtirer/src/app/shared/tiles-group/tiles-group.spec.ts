import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, RenderResult, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { tilesSetMock } from '../../../test-data/tiles-set.data';
import { TileModel } from '../../core/models/mosaic-project.model';
import { TileSelection } from '../tile-selection/tile-selection';
import { TilesGroup } from './tiles-group';

describe('TilesGroup', () => {
    const user = userEvent.setup();
    const [firstTile, secondTile] = tilesSetMock.tiles;
    const scrollIntoView = vi.fn();
    const onTilePreviewed = vi.fn<(tileId: string) => void>();
    const onAction = vi.fn<(tile: TileModel) => void>();

    beforeEach(() => {
        vi.clearAllMocks();
        Element.prototype.scrollIntoView = scrollIntoView;
        Element.prototype.getAnimations = vi.fn(() => []);
    });

    async function renderGroup(tiles: TileModel[] = tilesSetMock.tiles): Promise<RenderResult<unknown>> {
        const template = `
            <app-tiles-group name="Lorem" [tiles]="tiles">
                <span empty>No tiles</span>
                <ng-template #tileActions let-tile>
                    <button (click)="onAction(tile)">Action</button>
                </ng-template>
            </app-tiles-group>
        `;
        const view = await render(template, {
            imports: [TilesGroup],
            providers: [TileSelection, provideTranslateService({})],
            componentProperties: { tiles, onAction },
        });
        TestBed.inject(TileSelection).tilePreviewed$.subscribe(onTilePreviewed);

        return view;
    }

    function getTile({ id }: TileModel): HTMLElement {
        return screen.getByText(id.slice(0, 8));
    }

    function getSelectedTileId(): string | null {
        return TestBed.inject(TileSelection).selectedTileId();
    }

    function isExpanded(): boolean {
        return screen.getByRole('button', { name: 'Lorem' }).getAttribute('aria-expanded') === 'true';
    }

    it('expands and collapses on click', async () => {
        await renderGroup();
        expect(isExpanded()).toBe(false);

        await user.click(screen.getByRole('button', { name: 'Lorem' }));
        expect(isExpanded()).toBe(true);

        await user.click(screen.getByRole('button', { name: 'Lorem' }));
        expect(isExpanded()).toBe(false);
    });

    it('expands when one of its tiles is selected and stays expanded when the selection is cleared', async () => {
        const { fixture } = await renderGroup();
        const selection = TestBed.inject(TileSelection);

        selection.toggle(secondTile.id);
        await fixture.whenStable();
        expect(isExpanded()).toBe(true);

        selection.clear();
        await fixture.whenStable();
        expect(isExpanded()).toBe(true);
    });

    it('stays collapsed when a tile of another group is selected', async () => {
        const { fixture } = await renderGroup();

        TestBed.inject(TileSelection).toggle('unknown');
        await fixture.whenStable();

        expect(isExpanded()).toBe(false);
    });

    it('scrolls the list to the selected tile', async () => {
        await renderGroup();

        TestBed.inject(TileSelection).toggle(secondTile.id);

        await vi.waitFor(() => expect(scrollIntoView).toHaveBeenCalledOnce());
        const row = scrollIntoView.mock.contexts[0] as HTMLElement;
        expect(row.contains(getTile(secondTile))).toBe(true);
    });

    it('selects and previews the clicked tile', async () => {
        await renderGroup();

        await user.click(getTile(firstTile));

        expect(getSelectedTileId()).toBe(firstTile.id);
        expect(onTilePreviewed).toHaveBeenCalledExactlyOnceWith(firstTile.id);
    });

    it('moves the selection to another clicked tile', async () => {
        await renderGroup();
        await user.click(getTile(firstTile));

        await user.click(getTile(secondTile));

        expect(getSelectedTileId()).toBe(secondTile.id);
    });

    it('clears the selection without a preview when the selected tile is clicked again', async () => {
        await renderGroup();
        await user.click(getTile(firstTile));
        onTilePreviewed.mockClear();

        await user.click(getTile(firstTile));

        expect(getSelectedTileId()).toBeNull();
        expect(onTilePreviewed).not.toHaveBeenCalled();
    });

    it('runs the action of a tile without selecting it', async () => {
        await renderGroup();

        await user.click(screen.getAllByText('Action')[1]);

        expect(onAction).toHaveBeenCalledExactlyOnceWith(secondTile);
        expect(getSelectedTileId()).toBeNull();
    });

    it.each([
        { count: 0, tiles: [], isEmptyStateShown: true },
        { count: 2, tiles: tilesSetMock.tiles, isEmptyStateShown: false },
    ])('shows the empty state with $count tiles: $isEmptyStateShown', async ({ tiles, isEmptyStateShown }) => {
        await renderGroup(tiles);

        expect(screen.queryByText('No tiles') !== null).toBe(isEmptyStateShown);
    });
});
