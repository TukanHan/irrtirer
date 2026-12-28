import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CanvasObject, Vector } from 'active-canvas';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { faceSector } from '../../../test-data/sector.data';
import { OpenedContourObject } from '../../shared/canvas-objects/contour/opened-contour-object';
import { VertexObject } from '../../shared/canvas-objects/contour/vertex-object';
import { EditedContour } from './edited-contour';
import { EditedSectorContour } from './sectors-contours.interfaces';

const [first, second, third] = [new Vector(1, 1), new Vector(2, 2), new Vector(3, 3)];

describe('EditedContour', () => {
    let onVertexClicked: (vertex: Vector) => void;
    let contour: EditedContour;

    beforeEach(() => {
        vi.clearAllMocks();
        onVertexClicked = vi.fn();
        contour = new EditedContour(createEditedSector([first, second]), onVertexClicked);
        contour.addTo(activeCanvas);
    });

    function createEditedSector(vertices: Vector[], selectedVertex: Vector | null = null): EditedSectorContour {
        return { sector: { ...faceSector, vertices }, selectedVertex };
    }

    function getAddedObjects(): CanvasObject[] {
        return vi.mocked(activeCanvas.addCanvasObject).mock.calls.map(([object]) => object);
    }

    it('puts the line and all the vertices on the canvas', () => {
        expect(getAddedObjects()).toEqual([expect.any(OpenedContourObject), expect.any(VertexObject), expect.any(VertexObject)]);
    });

    it('adds only the new vertex', () => {
        vi.mocked(activeCanvas.addCanvasObject).mockClear();

        contour.update(createEditedSector([first, third, second]));

        expect(getAddedObjects()).toEqual([expect.any(VertexObject)]);
    });

    it('removes only the missing vertex', () => {
        const removeObject = vi.spyOn(CanvasObject.prototype, 'removeObject');
        const [, firstVertexObject] = getAddedObjects();

        contour.update(createEditedSector([second]));

        expect(removeObject.mock.contexts).toEqual([firstVertexObject]);
    });

    it('keeps the objects when the vertices only change their order', () => {
        const removeObject = vi.spyOn(CanvasObject.prototype, 'removeObject').mockClear();
        vi.mocked(activeCanvas.addCanvasObject).mockClear();

        contour.update(createEditedSector([second, first]));

        expect(activeCanvas.addCanvasObject).not.toHaveBeenCalled();
        expect(removeObject).not.toHaveBeenCalled();
    });

    it('reports the clicked vertex', () => {
        const secondVertexObject = getAddedObjects()[2] as VertexObject;

        secondVertexObject.onClick();

        expect(onVertexClicked).toHaveBeenCalledExactlyOnceWith(second);
    });
});
