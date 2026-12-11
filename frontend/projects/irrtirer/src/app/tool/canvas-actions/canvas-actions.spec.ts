import { signal } from '@angular/core';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ActionVisibility, CanvasAction } from './canvas-action.interface';
import { CanvasActions } from './canvas-actions';

function createAction(visibility: ActionVisibility): CanvasAction {
    return { visibility: signal(visibility), onClick: vi.fn(), iconName: 'crop', tooltipKey: 'lorem' };
}

describe('CanvasActions', () => {
    it('runs the action when clicked', async () => {
        const user = userEvent.setup();
        const action = createAction('off');
        await render('<app-canvas-actions [actions]="actions" />', {
            imports: [CanvasActions],
            providers: [provideTranslateService({})],
            componentProperties: { actions: [action] },
        });

        await user.click(screen.getByRole('button', { name: 'lorem' }));

        expect(action.onClick).toHaveBeenCalledOnce();
    });

    it('disables an action with disabled visibility', async () => {
        await render('<app-canvas-actions [actions]="actions" />', {
            imports: [CanvasActions],
            providers: [provideTranslateService({})],
            componentProperties: { actions: [createAction('disabled')] },
        });

        expect(screen.getByRole('button', { name: 'lorem' })).toHaveProperty('disabled', true);
    });
});
