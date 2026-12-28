import { Bounds, CanvasObject, CanvasRenderingContext, IVector, Vector, Viewport } from 'active-canvas';
import { Line } from '../../../core/models/math/line.model';
import { Triangle } from '../../../core/models/math/triangle.model';

export class TriangulatedContourObject extends CanvasObject {
    private readonly outerContour: Vector[];
    private readonly innerLines: Line[];

    private readonly bounds: Bounds;

    private readonly borderThickness: number = 8;
    private readonly innerThickness: number = 3;

    constructor(
        mesh: Triangle[],
        contour: Vector[],
        private readonly hexColor: string,
        private readonly order: number = 100,
    ) {
        super();

        this.bounds = Bounds.ofPoints(contour);
        this.outerContour = contour;
        this.innerLines = TriangulatedContourObject.getLines(mesh);
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    public drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.outerContour.length < 3) {
            return;
        }

        ctx.strokeStyle = this.hexColor;

        this.drawTriangulationMesh(ctx, viewport);
        this.drawBorder(ctx, viewport);
    }

    private drawBorder(ctx: CanvasRenderingContext, viewport: Viewport): void {
        ctx.lineWidth = this.borderThickness;
        let point: IVector = viewport.getViewportPosition(this.outerContour[0]);

        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        for (let i = 1; i < this.outerContour.length; ++i) {
            point = viewport.getViewportPosition(this.outerContour[i]);
            ctx.lineTo(point.x, point.y);
        }

        ctx.closePath();
        ctx.stroke();

        ctx.globalAlpha = 0.25;
        ctx.fillStyle = this.hexColor;
        ctx.fill();
    }

    private drawTriangulationMesh(ctx: CanvasRenderingContext, viewport: Viewport): void {
        ctx.lineWidth = this.innerThickness;
        ctx.globalAlpha = 0.3;

        for (const line of this.innerLines) {
            ctx.beginPath();

            const start: IVector = viewport.getViewportPosition(line.start);
            ctx.moveTo(start.x, start.y);
            const end: IVector = viewport.getViewportPosition(line.end);
            ctx.lineTo(end.x, end.y);

            ctx.stroke();
        }

        ctx.globalAlpha = 1;
    }

    private static getLines(mesh: Triangle[]): Line[] {
        const lines: Map<number, { line: Line; count: number }> = this.collectMeshLines(mesh);

        const innerLines: Line[] = [];

        for (const line of lines.values()) {
            if (line.count === 2) {
                innerLines.push(line.line);
            }
        }

        return innerLines;
    }

    public getOrder(): number {
        return this.order;
    }

    private static collectMeshLines(triangulationMesh: Triangle[]): Map<number, { line: Line; count: number }> {
        const lines = new Map<number, { line: Line; count: number }>();

        for (const triangle of triangulationMesh) {
            const triangleVertices = triangle.getVertices();
            let previousVertex: Vector = triangleVertices.at(-1)!;
            for (let i = 0; i < 3; ++i) {
                const currentVertex = triangleVertices[i];
                const vertices =
                    Vector.sqrMagnitude(previousVertex) < Vector.sqrMagnitude(currentVertex)
                        ? [previousVertex, currentVertex]
                        : [currentVertex, previousVertex];

                const line = new Line(vertices[0], vertices[1]);
                const lineHash: number = line.hash();

                const dictionaryValue = lines.get(lineHash);
                if (dictionaryValue) {
                    dictionaryValue.count++;
                } else {
                    lines.set(lineHash, { line, count: 1 });
                }

                previousVertex = currentVertex;
            }
        }

        return lines;
    }
}
