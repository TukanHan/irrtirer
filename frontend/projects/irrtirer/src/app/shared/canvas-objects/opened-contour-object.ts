import { Bounds, CanvasObject, CanvasRenderingContext, IVector, Viewport } from 'active-canvas';

const LINE_THICKNESS: number = 10;
const VERTEX_RADIUS: number = 7;
const SELECTED_VERTEX_RADIUS: number = 10;

export class OpenedContourObject extends CanvasObject {
    private bounds: Bounds;

    constructor(
        private vertices: IVector[],
        private selectedVertex: IVector | null,
        private hexColor: string,
        private readonly order: number = 100,
    ) {
        super();
        this.bounds = Bounds.ofPoints(vertices);
    }

    public setVertices(vertices: IVector[]): void {
        this.vertices = vertices;
        this.bounds = Bounds.ofPoints(vertices);
        this.requestRedraw();
    }

    public selectVertex(vertex: IVector | null): void {
        this.selectedVertex = vertex;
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
        if (this.vertices.length >= 2) {
            ctx.lineWidth = LINE_THICKNESS;
            ctx.strokeStyle = this.hexColor;
            ctx.setLineDash([LINE_THICKNESS]);

            ctx.beginPath();
            ctx.globalAlpha = 0.25;
            let point: IVector = viewport.getViewportPosition(this.vertices.at(-1)!);
            ctx.moveTo(point.x, point.y);
            point = viewport.getViewportPosition(this.vertices[0]);
            ctx.lineTo(point.x, point.y);
            ctx.stroke();

            ctx.globalAlpha = 0.7;
            ctx.setLineDash([]);

            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            for (let i = 1; i < this.vertices.length; ++i) {
                point = viewport.getViewportPosition(this.vertices[i]);
                ctx.lineTo(point.x, point.y);
            }

            ctx.stroke();
        }

        ctx.globalAlpha = 1;
        this.vertices.forEach((vertex) => this.drawVertex(ctx, viewport, vertex));
    }

    private drawVertex(ctx: CanvasRenderingContext, viewport: Viewport, vertex: IVector): void {
        const { x, y } = viewport.getViewportPosition(vertex);
        const radius = vertex === this.selectedVertex ? SELECTED_VERTEX_RADIUS : VERTEX_RADIUS;

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, 2 * Math.PI);

        ctx.fillStyle = this.hexColor;
        ctx.fill();
    }

    public getOrder(): number {
        return this.order;
    }
}
