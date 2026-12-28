import { Bounds, CanvasObject, CanvasRenderingContext, IVector, Vector, Viewport } from 'active-canvas';

const LINE_THICKNESS: number = 10;
const ORDER: number = 100;

export class OpenedContourObject extends CanvasObject {
    private bounds: Bounds;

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

    public getOrder(): number {
        return ORDER;
    }
}
