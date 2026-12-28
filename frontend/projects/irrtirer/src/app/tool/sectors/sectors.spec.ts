import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Bounds, Vector, Viewport } from 'active-canvas';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { imageObjectMock } from '../../../test-data/image-object.data';
import { faceSector } from '../../../test-data/sector.data';
import { ClosedContourObject } from '../../shared/canvas-objects/closed-contour-object';
import { ImageObject } from '../../shared/canvas-objects/image-object';
import { OpenedContourObject } from '../../shared/canvas-objects/opened-contour-object';
import { CanvasAction } from '../canvas-actions/canvas-action.interface';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView } from '../tool-view.interface';
import { SectorContourEdition } from './sector-contour-edition/sector-contour-edition';
import { SectorPropertyEditor } from './sector-property-editor/sector-property-editor';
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
                { path: 'other', component: OtherView },
                {
                    path: '',
                    component: Sectors,
                    children: [
                        { path: '', pathMatch: 'full', component: OtherView },
                        { path: 'contour', component: SectorContourEdition },
                        { path: ':id/contour', component: SectorContourEdition },
                        { path: ':id/property', component: SectorPropertyEditor },
                    ],
                },
            ],
            componentProperties: { onActivate },
            providers: [
                provideMockStore({ initialState }),
                provideTranslateService({}),
                provideHttpClient(),
                provideHttpClientTesting(),
                { provide: CanvasToolkit, useValue: {} },
            ],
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

    it.each([{ destination: '' }, { destination: 'other' }])(
        'makes the canvas clickable only until the contour edition is left for "$destination"',
        async ({ destination }) => {
            await finishImageLoading();
            await navigate('contour');
            expect(activeCanvas.options().isClickable).toBe(true);

            await navigate(destination);

            expect(activeCanvas.options().isClickable).toBe(false);
        },
    );

    it('changes the edited contour in place, leaving the canvas objects as they are', async () => {
        const setVertices = vi.spyOn(OpenedContourObject.prototype, 'setVertices');
        await finishImageLoading();
        await navigate('contour');
        vi.mocked(activeCanvas.addCanvasObject).mockClear();

        activeCanvas.clicked.emit({ x: 1, y: 2 });
        await screen.findByText('(1.00, 2.00)');

        expect(setVertices).toHaveBeenLastCalledWith([new Vector(1, 2)]);
        expect(activeCanvas.addCanvasObject).not.toHaveBeenCalled();
    });

    it('adds a new vertex after the one clicked on the canvas', async () => {
        await finishImageLoading();
        await navigate(`${faceSector.id}/contour`);
        const contour = vi
            .mocked(activeCanvas.addCanvasObject)
            .mock.calls.map(([object]) => object)
            .find((object) => object instanceof OpenedContourObject)!;
        const viewport = new Viewport(faceSector.vertices[3], 1, { width: 800, height: 600 });

        contour.onClick({ x: 400, y: 300 }, viewport);
        activeCanvas.clicked.emit({ x: 1, y: 2 });

        await screen.findByText('(1.00, 2.00)');
        const labels = screen.getAllByText(/^\(.+, .+\)$/).map(({ textContent }) => textContent.trim());
        expect(labels[4]).toBe('(1.00, 2.00)');
    });

    describe('opening a sector', () => {
        const sectorArea = Bounds.ofPoints(faceSector.vertices).scaledBy(1.5);

        it.each([{ edition: 'contour' }, { edition: 'property' }])(
            'travels to the sector when its $edition edition is opened',
            async ({ edition }) => {
                await finishImageLoading();
                vi.mocked(activeCanvas.showArea).mockClear();

                await navigate(`${faceSector.id}/${edition}`);

                expect(activeCanvas.showArea).toHaveBeenCalledExactlyOnceWith(sectorArea);
            },
        );

        it('travels to the sector after the image is shown when the image loads later', async () => {
            await navigate(`${faceSector.id}/contour`);
            expect(activeCanvas.showArea).not.toHaveBeenCalled();

            await finishImageLoading();

            expect(vi.mocked(activeCanvas.showArea).mock.calls).toEqual([[imageObjectMock.getBounds(), 'instant'], [sectorArea]]);
        });

        it('does not move the view when the contour changes', async () => {
            const user = userEvent.setup();
            await finishImageLoading();
            await navigate(`${faceSector.id}/contour`);
            vi.mocked(activeCanvas.showArea).mockClear();
            const removeButtons = screen.getAllByRole('button', { name: 'tool.sectors.sectorContour.removeVertex' });

            await user.click(removeButtons[0]);
            activeCanvas.clicked.emit({ x: 1, y: 2 });

            expect(await screen.findByText('(1.00, 2.00)')).toBeTruthy();
            expect(screen.getAllByRole('button', { name: 'tool.sectors.sectorContour.removeVertex' })).toHaveLength(removeButtons.length);
            expect(activeCanvas.showArea).not.toHaveBeenCalled();
        });

        it('does not move the view for a new sector', async () => {
            await finishImageLoading();
            vi.mocked(activeCanvas.showArea).mockClear();

            await navigate('contour');
            activeCanvas.clicked.emit({ x: 1, y: 2 });

            expect(await screen.findByText('(1.00, 2.00)')).toBeTruthy();
            expect(activeCanvas.showArea).not.toHaveBeenCalled();
        });
    });
});
