import { Bounds, CanvasObject, CanvasRenderingContext, Vector, Viewport } from 'active-canvas';

const LINE_THICKNESS_PX = 10;
const LINE_OPACITY = 0.7;
const OPEN_EDGE_OPACITY = 0.25;
const OPEN_EDGE_DASH_PX = [LINE_THICKNESS_PX];

export class OpenedContourObject extends CanvasObject {
    private bounds: Bounds;

    private pointToInsert: Vector | null = null;

    private insertionIndex: number = 0;

    constructor(
        private vertices: Vector[],
        private hexColor: string,
    ) {
        super();
        this.bounds = Bounds.ofPoints(vertices);
    }

    public setVertices(vertices: Vector[]): void {
        this.vertices = vertices;
        this.updateBounds();
        this.requestRedraw();
    }

    /** The open edge leads through this point, showing the contour after its insertion. */
    public setPointToInsert(pointToInsert: Vector | null): void {
        this.pointToInsert = pointToInsert;
        this.updateBounds();
        this.requestRedraw();
    }

    private updateBounds(): void {
        const points = this.pointToInsert ? [...this.vertices, this.pointToInsert] : this.vertices;
        this.bounds = Bounds.ofPoints(points);
    }

    /** The edge that a vertex inserted at the given index would split is dashed. Both 0 and the number of vertices mean the closing edge. */
    public setInsertionIndex(insertionIndex: number): void {
        this.insertionIndex = insertionIndex;
        this.requestRedraw();
    }

    public setColor(hexColor: string): void {
        this.hexColor = hexColor;
        this.requestRedraw();
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    public drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.vertices.length === 0) {
            return;
        }

        ctx.lineWidth = LINE_THICKNESS_PX;
        ctx.strokeStyle = this.hexColor;

        this.drawSolidEdges(ctx, viewport);
        this.drawOpenEdge(ctx, viewport);
    }

    private drawSolidEdges(ctx: CanvasRenderingContext, viewport: Viewport): void {
        ctx.globalAlpha = LINE_OPACITY;

        ctx.beginPath();
        OpenedContourObject.moveTo(ctx, viewport, this.getVertexAfterInsertion(0));
        for (let i = 1; i < this.vertices.length; ++i) {
            OpenedContourObject.lineTo(ctx, viewport, this.getVertexAfterInsertion(i));
        }

        ctx.stroke();
    }

    private drawOpenEdge(ctx: CanvasRenderingContext, viewport: Viewport): void {
        const start: Vector = this.vertices.at(this.insertionIndex - 1)!;
        const end: Vector = this.getVertexAfterInsertion(0);

        ctx.globalAlpha = OPEN_EDGE_OPACITY;
        ctx.setLineDash(OPEN_EDGE_DASH_PX);

        ctx.beginPath();
        OpenedContourObject.moveTo(ctx, viewport, start);
        if (this.pointToInsert) {
            OpenedContourObject.lineTo(ctx, viewport, this.pointToInsert);
            OpenedContourObject.moveTo(ctx, viewport, end);
            OpenedContourObject.lineTo(ctx, viewport, this.pointToInsert);
        } else {
            OpenedContourObject.lineTo(ctx, viewport, end);
        }

        ctx.stroke();
    }

    private getVertexAfterInsertion(offset: number): Vector {
        return this.vertices[(this.insertionIndex + offset) % this.vertices.length];
    }

    private static moveTo(ctx: CanvasRenderingContext, viewport: Viewport, { x, y }: Vector): void {
        ctx.moveTo(viewport.getViewportXPosition(x), viewport.getViewportYPosition(y));
    }

    private static lineTo(ctx: CanvasRenderingContext, viewport: Viewport, { x, y }: Vector): void {
        ctx.lineTo(viewport.getViewportXPosition(x), viewport.getViewportYPosition(y));
    }
}
