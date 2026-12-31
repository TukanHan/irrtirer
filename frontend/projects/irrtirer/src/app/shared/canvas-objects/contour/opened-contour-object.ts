import { Bounds, CanvasObject, CanvasRenderingContext, Vector, Viewport } from 'active-canvas';

const LINE_THICKNESS_PX = 10;
const LINE_OPACITY = 0.7;
const OPEN_EDGE_OPACITY = 0.25;
const OPEN_EDGE_DASH_PX = [LINE_THICKNESS_PX];

export class OpenedContourObject extends CanvasObject {
    private bounds: Bounds;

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
        this.bounds = Bounds.ofPoints(vertices);
        this.requestRedraw();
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
        if (this.vertices.length < 2) {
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
        let point: Vector = viewport.getViewportPosition(this.getVertexAfterInsertion(0));
        ctx.moveTo(point.x, point.y);
        for (let i = 1; i < this.vertices.length; ++i) {
            point = viewport.getViewportPosition(this.getVertexAfterInsertion(i));
            ctx.lineTo(point.x, point.y);
        }

        ctx.stroke();
    }

    private drawOpenEdge(ctx: CanvasRenderingContext, viewport: Viewport): void {
        const start: Vector = viewport.getViewportPosition(this.vertices.at(this.insertionIndex - 1)!);
        const end: Vector = viewport.getViewportPosition(this.getVertexAfterInsertion(0));

        ctx.globalAlpha = OPEN_EDGE_OPACITY;
        ctx.setLineDash(OPEN_EDGE_DASH_PX);

        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
    }

    private getVertexAfterInsertion(offset: number): Vector {
        return this.vertices[(this.insertionIndex + offset) % this.vertices.length];
    }
}
