import { CanvasApi, Vector } from 'active-canvas';
import { OpenedContourObject } from '../../shared/canvas-objects/contour/opened-contour-object';
import { VertexObject } from '../../shared/canvas-objects/contour/vertex-object';
import { Layer } from '../../shared/canvas-objects/layer';
import { getInsertionIndex } from './insertion-index';
import { EditedSectorContour, MovedVertex } from './sectors-contours.interfaces';

export class EditedContour {
    private readonly line = new OpenedContourObject([], '');

    private readonly vertexObjects = new Map<Vector, VertexObject>();

    private vertices: Vector[] = [];

    private activeCanvas: CanvasApi | null = null;

    constructor(
        editedSector: EditedSectorContour,
        private readonly onVertexClicked: (vertex: Vector) => void,
        private readonly onVertexMoved: (movedVertex: MovedVertex) => void,
    ) {
        this.update(editedSector);
    }

    public addTo(activeCanvas: CanvasApi): void {
        this.activeCanvas = activeCanvas;
        activeCanvas.addCanvasObject(this.line, Layer.EditedSector);
        this.vertexObjects.forEach((vertexObject) => activeCanvas.addCanvasObject(vertexObject, Layer.Vertices));
    }

    public remove(): void {
        this.activeCanvas = null;
        this.line.removeObject();
        this.vertexObjects.forEach((vertexObject) => vertexObject.removeObject());
    }

    public update({ sector, selectedVertex }: EditedSectorContour): void {
        this.vertices = sector.vertices;
        this.line.setVertices(sector.vertices);
        this.line.setInsertionIndex(getInsertionIndex(sector.vertices, selectedVertex));
        this.line.setColor(sector.color);

        this.removeMissingVertices(sector.vertices);
        this.addNewVertices(sector.vertices);

        this.vertexObjects.forEach((vertexObject, vertex) => {
            vertexObject.setSelected(vertex === selectedVertex);
        });
    }

    public setPointToInsert(pointToInsert: Vector | null): void {
        this.line.setPointToInsert(pointToInsert);
    }

    private moveVertex(previous: Vector, current: Vector): void {
        const vertexObject = this.vertexObjects.get(previous)!;
        this.vertexObjects.delete(previous);
        this.vertexObjects.set(current, vertexObject);

        this.vertices = this.vertices.map((vertex) => (vertex === previous ? current : vertex));
        this.line.setVertices(this.vertices);

        this.onVertexMoved({ previous, current });
    }

    private removeMissingVertices(vertices: Vector[]): void {
        this.vertexObjects.forEach((vertexObject, vertex) => {
            if (!vertices.includes(vertex)) {
                vertexObject.removeObject();
                this.vertexObjects.delete(vertex);
            }
        });
    }

    private addNewVertices(vertices: Vector[]): void {
        for (const vertex of vertices) {
            if (!this.vertexObjects.has(vertex)) {
                const vertexObject = new VertexObject(vertex, this.onVertexClicked, (previous, current) => this.moveVertex(previous, current));
                this.vertexObjects.set(vertex, vertexObject);
                this.activeCanvas?.addCanvasObject(vertexObject, Layer.Vertices);
            }
        }
    }
}
