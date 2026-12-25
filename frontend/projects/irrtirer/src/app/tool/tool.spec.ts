import { ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { fireEvent, render } from '@testing-library/angular';
import { afterEach, describe, expect, it, MockInstance, vi } from 'vitest';
import { ActiveCanvas } from 'active-canvas';
import { Tool } from './tool';

interface RenderedTool {
    fixture: ComponentFixture<Tool>;
    redraw: MockInstance<ActiveCanvas['redraw']>;
    canvas: Element;
}

describe('Tool', () => {
    const initialState = {
        mosaicProject: {
            config: {
                base64Image: '',
                mosaicWidth: 100,
            },
            tilesSets: [],
            sectors: [],
        },
        userPreferences: {},
    };

    afterEach(() => vi.restoreAllMocks());

    async function renderTool(): Promise<RenderedTool> {
        const redraw = vi.spyOn(ActiveCanvas.prototype, 'redraw');
        const { fixture, container } = await render(Tool, {
            providers: [provideRouter([]), provideMockStore({ initialState }), provideTranslateService({})],
        });
        await fixture.whenStable();
        redraw.mockClear();

        return { fixture, redraw, canvas: container.querySelector('ac-active-canvas canvas')! };
    }

    it('should create', async () => {
        const { fixture } = await renderTool();

        expect(fixture.componentInstance).toBeTruthy();
    });

    it('redraws the canvas when the theme changes', async () => {
        const { fixture, redraw } = await renderTool();

        fixture.debugElement.injector.get(MockStore).setState({ ...initialState, userPreferences: { theme: 'light' } });
        await fixture.whenStable();

        expect(redraw).toHaveBeenCalledOnce();
    });

    it('does not request another redraw when the viewport changes', async () => {
        const { fixture, redraw, canvas } = await renderTool();

        fireEvent.wheel(canvas, { deltaY: 100 });
        await fixture.whenStable();

        expect(redraw).toHaveBeenCalledOnce();
    });
});
