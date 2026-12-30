import { signal } from '@angular/core';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Bounds } from 'active-canvas';
import { ActionVisibility, CanvasAction } from './canvas-action.interface';
import { CanvasActions } from './canvas-actions';

function createAction(visibility: ActionVisibility, pressed?: boolean): CanvasAction {
    const action: CanvasAction = { visibility: signal(visibility), onClick: vi.fn(), iconName: 'crop', tooltipKey: 'lorem' };
    if (pressed !== undefined) {
        action.pressed = signal(pressed);
    }
    return action;
}

const objectsBounds = new Bounds(-1, -2, 3, 4);

const canvas = { focus: vi.fn(), showArea: vi.fn(), getObjectsBounds: () => objectsBounds };

async function renderActions(actions: CanvasAction[]): Promise<void> {
    await render('<app-canvas-actions [actions]="actions" [canvas]="canvas" /><input aria-label="Lorem ipsum" />', {
        imports: [CanvasActions],
        providers: [provideTranslateService({})],
        componentProperties: { actions, canvas },
    });
}

describe('CanvasActions', () => {
    beforeEach(() => vi.clearAllMocks());

    it('runs the action when clicked', async () => {
        const user = userEvent.setup();
        const action = createAction('enabled');
        await renderActions([action]);

        await user.click(screen.getByRole('button', { name: 'lorem' }));

        expect(action.onClick).toHaveBeenCalledOnce();
    });

    it('shows everything on the canvas from the controls menu', async () => {
        const user = userEvent.setup();
        await renderActions([]);

        await user.click(screen.getByRole('button', { name: 'tool.controls.label' }));
        await user.click(await screen.findByRole('menuitem', { name: 'tool.controls.showAll' }));

        expect(canvas.showArea).toHaveBeenCalledExactlyOnceWith(objectsBounds);
    });

    it('shows everything on the canvas with Shift + 1', async () => {
        const user = userEvent.setup();
        await renderActions([]);

        await user.keyboard('{Shift>}[Digit1]{/Shift}');

        expect(canvas.showArea).toHaveBeenCalledExactlyOnceWith(objectsBounds);
    });

    it('ignores Shift + 1 while typing in a field', async () => {
        const user = userEvent.setup();
        await renderActions([]);
        await user.click(screen.getByRole('textbox'));

        await user.keyboard('{Shift>}[Digit1]{/Shift}');

        expect(canvas.showArea).not.toHaveBeenCalled();
    });

    it('disables an action with disabled visibility', async () => {
        await renderActions([createAction('disabled')]);

        expect(screen.getByRole('button', { name: 'lorem' })).toHaveProperty('disabled', true);
    });

    it('does not mark a plain action as a toggle', async () => {
        await renderActions([createAction('enabled')]);

        expect(screen.getByRole('button', { name: 'lorem' }).hasAttribute('aria-pressed')).toBe(false);
    });

    it.each([true, false])('reflects pressed %s of a toggle action', async (pressed) => {
        await renderActions([createAction('enabled', pressed)]);

        expect(screen.getByRole('button', { name: 'lorem' }).getAttribute('aria-pressed')).toBe(String(pressed));
    });
});
