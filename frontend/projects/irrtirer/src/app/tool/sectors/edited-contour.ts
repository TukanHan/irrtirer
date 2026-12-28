import { IActiveCanvas, Vector } from 'active-canvas';
import { OpenedContourObject } from '../../shared/canvas-objects/contour/opened-contour-object';
import { VertexObject } from '../../shared/canvas-objects/contour/vertex-object';
import { EditedSectorContour } from './sectors-contours.interfaces';

export class EditedContour {
    private readonly line = new OpenedContourObject([], '');

    private readonly vertexObjects = new Map<Vector, VertexObject>();

    private activeCanvas: IActiveCanvas | null = null;

    constructor(
        editedSector: EditedSectorContour,
        private readonly onVertexClicked: (vertex: Vector) => void,
    ) {
        this.update(editedSector);
    }

    public addTo(activeCanvas: IActiveCanvas): void {
        this.activeCanvas = activeCanvas;
        activeCanvas.addCanvasObject(this.line);
        this.vertexObjects.forEach((vertexObject) => activeCanvas.addCanvasObject(vertexObject));
    }

    public remove(): void {
        this.activeCanvas = null;
        this.line.removeObject();
        this.vertexObjects.forEach((vertexObject) => vertexObject.removeObject());
    }

    public update({ sector, selectedVertex }: EditedSectorContour): void {
        this.line.setVertices(sector.vertices);
        this.line.setColor(sector.color);

        this.removeMissingVertices(sector.vertices);
        this.addNewVertices(sector.vertices, sector.color);

        this.vertexObjects.forEach((vertexObject, vertex) => {
            vertexObject.setColor(sector.color);
            vertexObject.setSelected(vertex === selectedVertex);
        });
    }

    private removeMissingVertices(vertices: Vector[]): void {
        this.vertexObjects.forEach((vertexObject, vertex) => {
            if (!vertices.includes(vertex)) {
                vertexObject.removeObject();
                this.vertexObjects.delete(vertex);
            }
        });
    }

    private addNewVertices(vertices: Vector[], color: string): void {
        for (const vertex of vertices) {
            if (!this.vertexObjects.has(vertex)) {
                const vertexObject = new VertexObject(vertex, color, () => this.onVertexClicked(vertex));
                this.vertexObjects.set(vertex, vertexObject);
                this.activeCanvas?.addCanvasObject(vertexObject);
            }
        }
    }
}
