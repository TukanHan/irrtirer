import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { tilesSetMock } from '../../../../test-data/tiles-set.data';
import { TileSelection } from '../../../shared/tile-selection/tile-selection';
import { TrayEventBus } from '../tray-event-bus';
import { TilesSetListElem } from './tiles-set-list-elem';

describe('TilesSetListElem', () => {
    beforeEach(() => {
        Element.prototype.scrollIntoView = vi.fn();
        Element.prototype.getAnimations = vi.fn(() => []);
    });

    it('expands and stays expanded when one of its tiles is selected and cleared', async () => {
        const { fixture } = await render('<app-tiles-set-list-elem [tilesSet]="tilesSet" />', {
            imports: [TilesSetListElem],
            providers: [TileSelection, TrayEventBus, provideMockStore(), provideTranslateService({})],
            componentProperties: { tilesSet: tilesSetMock },
        });
        const selection = TestBed.inject(TileSelection);
        const expandButton = screen.getByRole('button', { name: tilesSetMock.name });
        expect(expandButton.getAttribute('aria-expanded')).toBe('false');

        selection.toggle(tilesSetMock.tiles[1].id);
        await fixture.whenStable();
        expect(expandButton.getAttribute('aria-expanded')).toBe('true');

        selection.clear();
        await fixture.whenStable();
        expect(expandButton.getAttribute('aria-expanded')).toBe('true');
    });
});
