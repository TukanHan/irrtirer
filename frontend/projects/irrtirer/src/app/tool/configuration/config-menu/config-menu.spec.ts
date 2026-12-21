import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, Mock, vi } from 'vitest';
import { MosaicProjectModel } from '../../../core/models/mosaic-project.model';
import { ProjectArchive } from '../../../core/services/project-archive/project-archive';
import { MosaicProjectActions } from '../../../core/state/mosaic-project/mosaic-project.actions';
import { ConfigurationEventBus } from '../configuration-event-bus';
import { ConfigMenu } from './config-menu';

const project: MosaicProjectModel = {
    config: { base64Image: '', mosaicWidth: 100 },
    tilesSets: [],
    sectors: [],
};

const exampleButton = { name: 'tool.config.menu.loadExampleProject' };

interface RenderedMenu {
    dispatch: Mock;
    eventBus: ConfigurationEventBus;
}

async function renderMenu(mosaicProject: MosaicProjectModel | null, loadExampleProject = vi.fn()): Promise<RenderedMenu> {
    const { fixture } = await render(ConfigMenu, {
        providers: [
            provideMockStore({ initialState: { mosaicProject } }),
            provideTranslateService({}),
            ConfigurationEventBus,
            { provide: ProjectArchive, useValue: { loadExampleProject } },
        ],
    });
    const store = fixture.debugElement.injector.get(MockStore);
    const eventBus = fixture.debugElement.injector.get(ConfigurationEventBus);

    return { dispatch: vi.spyOn(store, 'dispatch'), eventBus };
}

describe('ConfigMenu', () => {
    it('opens the example project and focuses on its image', async () => {
        const user = userEvent.setup();
        const { dispatch, eventBus } = await renderMenu(null, vi.fn().mockResolvedValue(project));

        await user.click(screen.getByRole('button', exampleButton));

        expect(dispatch).toHaveBeenCalledWith(MosaicProjectActions.projectCreated({ project }));
        expect(eventBus.imageChange()).toEqual({ mosaicConfig: project.config, shouldFocus: true });
    });

    it('shows an error when the example project cannot be loaded', async () => {
        const user = userEvent.setup();
        const { dispatch } = await renderMenu(null, vi.fn().mockRejectedValue(new Error()));

        await user.click(screen.getByRole('button', exampleButton));

        expect(await screen.findByText('tool.config.menu.loadProjectError')).toBeTruthy();
        expect(dispatch).not.toHaveBeenCalled();
    });

    it('hides the example project when a project is open', async () => {
        await renderMenu(project);

        expect(screen.queryByRole('button', exampleButton)).toBeNull();
    });
});
