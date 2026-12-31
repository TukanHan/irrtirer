import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { tilesSetMock } from '../../../../test-data/tiles-set.data';
import { TileSelection } from '../../../shared/tile-selection/tile-selection';
import { TilesSetListElem } from './tiles-set-list-elem';

@Component({ template: '' })
class Details {}

describe('TilesSetListElem', () => {
    it('opens the details of a tile from its menu without selecting the tile', async () => {
        const user = userEvent.setup();
        await render('<app-tiles-set-list-elem [tilesSet]="tilesSet" />', {
            imports: [TilesSetListElem],
            providers: [
                TileSelection,
                provideMockStore(),
                provideTranslateService({}),
                provideRouter([{ path: 'tool/tray/tile/:id', component: Details }]),
            ],
            componentProperties: { tilesSet: tilesSetMock },
        });
        await user.click(screen.getByRole('button', { name: tilesSetMock.name }));
        const [, firstTileMenuButton] = screen.getAllByRole('button', { name: 'common.moreActions' });

        await user.click(firstTileMenuButton);
        await user.click(await screen.findByRole('menuitem', { name: /common.details/ }));

        await vi.waitFor(() => expect(TestBed.inject(Router).url).toBe(`/tool/tray/tile/${tilesSetMock.tiles[0].id}`));
        expect(TestBed.inject(TileSelection).selectedTileId()).toBeNull();
    });
});
