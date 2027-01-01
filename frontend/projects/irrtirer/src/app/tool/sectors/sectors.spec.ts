import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Bounds, Vector } from 'active-canvas';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { imageObjectMock } from '../../../test-data/image-object.data';
import { faceSector } from '../../../test-data/sector.data';
import { ClosedContourObject } from '../../shared/canvas-objects/contour/closed-contour-object';
import { OpenedContourObject } from '../../shared/canvas-objects/contour/opened-contour-object';
import { VertexObject } from '../../shared/canvas-objects/contour/vertex-object';
import { ImageObject } from '../../shared/canvas-objects/image-object';
import { Layer } from '../../shared/canvas-objects/layer';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView } from '../tool-view.interface';
import { SectorContourEdition } from './sector-contour-edition/sector-contour-edition';
import { SectorPropertyEditor } from './sector-property-editor/sector-property-editor';
import { Sectors } from './sectors';
import { SectorsContoursList } from './sectors-contours-list/sectors-contours-list';

@Component({ template: '' })
class OtherView {}

const initialState = {
    mosaicProject: { config: { base64Image: '', mosaicWidth: 100 }, sectors: [faceSector] },
};

const sectorArea = Bounds.ofPoints(faceSector.vertices).scaledBy(1.5);

describe('Sectors', () => {
    let finishImageLoading: () => Promise<void>;
    let navigate: (path: string) => Promise<boolean>;

    const onActivate = (view: ToolView | OtherView): void => {
        if ('sectionEntered' in view) {
            view.sectionEntered(activeCanvas, true);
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
                        { path: 'list', component: SectorsContoursList },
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
        expect(activeCanvas.addCanvasObject).toHaveBeenCalledWith(imageObjectMock, Layer.Image);
        expect(activeCanvas.addCanvasObject).toHaveBeenCalledWith(expect.any(ClosedContourObject), Layer.Sectors);
    });

    it('does not touch the canvas when it was left before the image loaded', async () => {
        await navigate('other');
        await finishImageLoading();

        expect(activeCanvas.removeObjects).not.toHaveBeenCalled();
        expect(activeCanvas.addCanvasObject).not.toHaveBeenCalled();
    });

    it('shows the whole image at once when opened', async () => {
        await finishImageLoading();

        expect(activeCanvas.showArea).toHaveBeenLastCalledWith(imageObjectMock.getBounds(), 'instant');
    });

    it.each([{ destination: '' }, { destination: 'other' }])(
        'lets the user pick points on the canvas only until the contour edition is left for "$destination"',
        async ({ destination }) => {
            await finishImageLoading();
            await navigate('contour');
            expect(activeCanvas.options().isPickingPoint).toBe(true);

            await navigate(destination);

            expect(activeCanvas.options().isPickingPoint).toBe(false);
        },
    );

    it('selects the clicked contour in place, without adding it to the canvas again', async () => {
        const setSelected = vi.spyOn(ClosedContourObject.prototype, 'setSelected');
        await finishImageLoading();
        await navigate('list');
        const contourObject = vi
            .mocked(activeCanvas.addCanvasObject)
            .mock.calls.map(([object]) => object)
            .findLast((object) => object instanceof ClosedContourObject)!;
        vi.mocked(activeCanvas.addCanvasObject).mockClear();
        setSelected.mockClear();

        contourObject.onClick();

        expect(setSelected).toHaveBeenCalledExactlyOnceWith(true);
        expect(setSelected.mock.contexts).toEqual([contourObject]);
        expect(activeCanvas.addCanvasObject).not.toHaveBeenCalled();
    });

    it('changes the edited contour in place, adding only the new vertex to the canvas', async () => {
        await finishImageLoading();
        await navigate('contour');
        vi.mocked(activeCanvas.addCanvasObject).mockClear();

        activeCanvas.clicked.emit({ x: 1, y: 2 });
        await screen.findByText('(1.00, 2.00)');

        expect(activeCanvas.addCanvasObject).toHaveBeenCalledExactlyOnceWith(expect.any(VertexObject), Layer.Vertices);
    });

    it('shows in the edited contour the point under the pointer', async () => {
        const setPointToInsert = vi.spyOn(OpenedContourObject.prototype, 'setPointToInsert');
        const point = new Vector(1, 2);
        await finishImageLoading();
        await navigate('contour');

        activeCanvas.hovered.emit(point);

        expect(setPointToInsert).toHaveBeenCalledExactlyOnceWith(point);
    });

    it('adds a new vertex after the one clicked on the canvas', async () => {
        await finishImageLoading();
        await navigate(`${faceSector.id}/contour`);
        const vertexObjects = vi
            .mocked(activeCanvas.addCanvasObject)
            .mock.calls.map(([object]) => object)
            .filter((object) => object instanceof VertexObject);

        vertexObjects[3].onClick();
        activeCanvas.clicked.emit({ x: 1, y: 2 });

        await screen.findByText('(1.00, 2.00)');
        const labels = screen.getAllByText(/^\(.+, .+\)$/).map(({ textContent }) => textContent.trim());
        expect(labels[4]).toBe('(1.00, 2.00)');
    });

    it('changes and selects the vertex dragged on the canvas', async () => {
        await finishImageLoading();
        await navigate(`${faceSector.id}/contour`);
        const vertexObjects = vi
            .mocked(activeCanvas.addCanvasObject)
            .mock.calls.map(([object]) => object)
            .filter((object) => object instanceof VertexObject);
        const { x, y } = faceSector.vertices[3];

        vertexObjects[3].onDrag({ x: 40 - x, y: 50 - y });
        await screen.findByText('(40.00, 50.00)');
        vertexObjects[3].onDrag({ x: 1, y: 1 });
        await screen.findByText('(41.00, 51.00)');
        activeCanvas.clicked.emit({ x: 1, y: 2 });
        await screen.findByText('(1.00, 2.00)');

        const labels = screen.getAllByText(/^\(.+, .+\)$/).map(({ textContent }) => textContent.trim());
        expect(labels.slice(3, 5)).toEqual(['(41.00, 51.00)', '(1.00, 2.00)']);
        expect(labels).toHaveLength(faceSector.vertices.length + 1);
    });

    describe('selecting a sector', () => {
        beforeEach(async () => {
            await finishImageLoading();
            await navigate('list');
            vi.mocked(activeCanvas.showArea).mockClear();
        });

        it('travels to the sector clicked on the list', async () => {
            await userEvent.click(screen.getByText(faceSector.name));

            expect(activeCanvas.showArea).toHaveBeenCalledExactlyOnceWith(sectorArea);
        });

        it('does not move the view when the sector is clicked on the canvas', () => {
            const contourObject = vi
                .mocked(activeCanvas.addCanvasObject)
                .mock.calls.map(([object]) => object)
                .findLast((object) => object instanceof ClosedContourObject)!;

            contourObject.onClick();

            expect(activeCanvas.showArea).not.toHaveBeenCalled();
        });

        it('does not move the view when the sector is deselected', async () => {
            await userEvent.click(screen.getByText(faceSector.name));
            vi.mocked(activeCanvas.showArea).mockClear();

            await userEvent.click(screen.getByText(faceSector.name));

            expect(activeCanvas.showArea).not.toHaveBeenCalled();
        });
    });

    describe('opening a sector', () => {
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
