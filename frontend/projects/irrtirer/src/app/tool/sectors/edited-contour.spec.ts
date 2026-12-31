import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CanvasObject, Vector } from 'active-canvas';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { faceSector } from '../../../test-data/sector.data';
import { OpenedContourObject } from '../../shared/canvas-objects/contour/opened-contour-object';
import { VertexObject } from '../../shared/canvas-objects/contour/vertex-object';
import { EditedContour } from './edited-contour';
import { EditedSectorContour, MovedVertex } from './sectors-contours.interfaces';

const [first, second, third] = [new Vector(1, 1), new Vector(2, 2), new Vector(3, 3)];

describe('EditedContour', () => {
    let onVertexClicked: (vertex: Vector) => void;
    let onVertexMoved: (movedVertex: MovedVertex) => void;
    let contour: EditedContour;

    beforeEach(() => {
        vi.clearAllMocks();
        onVertexClicked = vi.fn();
        onVertexMoved = vi.fn();
        contour = new EditedContour(createEditedSector([first, second]), onVertexClicked, onVertexMoved);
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

    it.each([
        { name: 'no vertex', selectedVertex: null, expected: 0 },
        { name: 'a middle vertex', selectedVertex: second, expected: 2 },
        { name: 'the last vertex', selectedVertex: third, expected: 3 },
    ])('opens the edge at index $expected when $name is selected', ({ selectedVertex, expected }) => {
        const setInsertionIndex = vi.spyOn(OpenedContourObject.prototype, 'setInsertionIndex');

        contour.update(createEditedSector([first, second, third], selectedVertex));

        expect(setInsertionIndex).toHaveBeenLastCalledWith(expected);
    });

    it('moves the line with the dragged vertex and keeps the same objects', () => {
        const setLineVertices = vi.spyOn(OpenedContourObject.prototype, 'setVertices');
        const secondVertexObject = getAddedObjects()[2] as VertexObject;
        const movedVertex = new Vector(5, 1);

        secondVertexObject.onDrag({ x: 3, y: -1 });

        expect(setLineVertices).toHaveBeenLastCalledWith([first, movedVertex]);
        expect(onVertexMoved).toHaveBeenCalledExactlyOnceWith({ previous: second, current: movedVertex });

        const { current } = vi.mocked(onVertexMoved).mock.calls[0][0];
        const removeObject = vi.spyOn(CanvasObject.prototype, 'removeObject').mockClear();
        vi.mocked(activeCanvas.addCanvasObject).mockClear();
        contour.update(createEditedSector([first, current], current));

        expect(removeObject).not.toHaveBeenCalled();
        expect(activeCanvas.addCanvasObject).not.toHaveBeenCalled();
    });

    it('reports the clicked vertex', () => {
        const secondVertexObject = getAddedObjects()[2] as VertexObject;

        secondVertexObject.onClick();

        expect(onVertexClicked).toHaveBeenCalledExactlyOnceWith(second);
    });
});
