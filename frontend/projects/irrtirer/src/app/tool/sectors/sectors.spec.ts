import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render } from '@testing-library/angular';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { imageObjectMock } from '../../../test-data/image-object.data';
import { faceSector } from '../../../test-data/sector.data';
import { ClosedContourObject } from '../../shared/canvas-objects/closed-contour-object';
import { ImageObject } from '../../shared/canvas-objects/image-object';
import { CanvasAction } from '../canvas-actions/canvas-action.interface';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView } from '../tool-view.interface';
import { Sectors } from './sectors';

@Component({ template: '' })
class OtherView {}

const initialState = {
    mosaicProject: { config: { base64Image: '', mosaicWidth: 100 }, sectors: [faceSector] },
};

describe('Sectors', () => {
    let finishImageLoading: () => Promise<void>;
    let navigate: (path: string) => Promise<boolean>;
    let canvasActions: CanvasAction[];

    const onActivate = (view: ToolView | OtherView): void => {
        if ('sectionEntered' in view) {
            ({ canvasActions } = view.sectionEntered(activeCanvas, true));
        }
    };

    beforeEach(async () => {
        vi.clearAllMocks();
        let resolveImage: (imageObject: ImageObject) => void;
        const image = new Promise<ImageObject>((resolve) => (resolveImage = resolve));
        vi.spyOn(CanvasToolkit, 'createImageObject').mockReturnValue(image);

        const view = await render('<router-outlet (activate)="onActivate($event)" />', {
            imports: [RouterOutlet],
            routes: [
                { path: '', component: Sectors },
                { path: 'other', component: OtherView },
            ],
            componentProperties: { onActivate },
            providers: [provideMockStore({ initialState }), provideTranslateService({}), { provide: CanvasToolkit, useValue: {} }],
        });
        await view.fixture.whenStable();

        navigate = view.navigate;
        finishImageLoading = async () => {
            resolveImage(imageObjectMock);
            await view.fixture.whenStable();
        };
    });

    it('leaves the previous view on the canvas until the image is loaded', () => {
        expect(CanvasToolkit.createImageObject).toHaveBeenCalled();
        expect(activeCanvas.removeObjects).not.toHaveBeenCalled();
        expect(activeCanvas.addCanvasObject).not.toHaveBeenCalled();
    });

    it('replaces the previous view once the image is loaded', async () => {
        await finishImageLoading();

        expect(activeCanvas.removeObjects).toHaveBeenCalledOnce();
        expect(activeCanvas.addCanvasObject).toHaveBeenCalledWith(imageObjectMock);
        expect(activeCanvas.addCanvasObject).toHaveBeenCalledWith(expect.any(ClosedContourObject));
    });

    it('does not touch the canvas when it was left before the image loaded', async () => {
        await navigate('other');
        await finishImageLoading();

        expect(activeCanvas.removeObjects).not.toHaveBeenCalled();
        expect(activeCanvas.addCanvasObject).not.toHaveBeenCalled();
    });

    it('shows the whole image at once when opened and travels to it on demand', async () => {
        await finishImageLoading();

        expect(activeCanvas.showArea).toHaveBeenLastCalledWith(imageObjectMock.getBounds(), 'instant');

        canvasActions.find(({ iconName }) => iconName === 'recenter')!.onClick();

        expect(activeCanvas.showArea).toHaveBeenLastCalledWith(imageObjectMock.getBounds());
    });
});
