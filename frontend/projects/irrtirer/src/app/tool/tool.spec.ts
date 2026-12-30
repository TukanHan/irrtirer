import { Dialog } from '@angular/cdk/dialog';
import { Component } from '@angular/core';
import { ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { fireEvent, render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, MockInstance, vi } from 'vitest';
import { ActiveCanvas } from 'active-canvas';
import { Tool } from './tool';

@Component({ template: '<input aria-label="Lorem ipsum" />' })
class TestDialog {}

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

    it('moves focus to the canvas with Ctrl + Space', async () => {
        const user = userEvent.setup();
        await renderTool();

        await user.keyboard('{Control>} {/Control}');

        expect(document.activeElement).toBe(screen.getByRole('application'));
    });

    it('moves focus to the canvas from the controls menu', async () => {
        const user = userEvent.setup();
        await renderTool();

        await user.click(screen.getByRole('button', { name: 'tool.controls.label' }));
        await user.click(await screen.findByRole('menuitem', { name: 'tool.controls.useKeyboard' }));

        expect(document.activeElement).toBe(screen.getByRole('application'));
    });

    it('closes the controls menu with Ctrl + Space', async () => {
        const user = userEvent.setup();
        const { fixture } = await renderTool();
        await user.click(screen.getByRole('button', { name: 'tool.controls.label' }));
        await screen.findByRole('menu');

        await user.keyboard('{Control>} {/Control}');
        await fixture.whenStable();

        expect(screen.queryByRole('menu')).toBeNull();
        expect(document.activeElement).toBe(screen.getByRole('application'));
    });

    it('leaves focus in an open dialog on Ctrl + Space', async () => {
        const user = userEvent.setup();
        const { fixture } = await renderTool();
        fixture.debugElement.injector.get(Dialog).open(TestDialog);
        const input = await screen.findByRole('textbox');
        await user.click(input);

        await user.keyboard('{Control>} {/Control}');

        expect(document.activeElement).toBe(input);
    });

    it('does not request another redraw when the viewport changes', async () => {
        const { fixture, redraw, canvas } = await renderTool();

        fireEvent.wheel(canvas, { deltaY: 100 });
        await fixture.whenStable();

        expect(redraw).toHaveBeenCalledOnce();
    });
});
