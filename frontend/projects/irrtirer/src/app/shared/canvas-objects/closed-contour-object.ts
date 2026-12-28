import { Bounds, CanvasObject, CanvasRenderingContext, IVector, Viewport } from 'active-canvas';

export class ClosedContourObject extends CanvasObject {
    private readonly bounds: Bounds;

    constructor(
        private readonly vertices: IVector[],
        private readonly hexColor: string,
        private readonly order: number = 10,
        private readonly lineThickness: number = 8,
    ) {
        super();
        this.bounds = Bounds.ofPoints(vertices);
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    public drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.vertices.length < 3) {
            return;
        }

        ctx.beginPath();
        let point: IVector = viewport.getViewportPosition(this.vertices[0]);
        ctx.moveTo(point.x, point.y);
        for (let i = 1; i < this.vertices.length; ++i) {
            point = viewport.getViewportPosition(this.vertices[i]);
            ctx.lineTo(point.x, point.y);
        }

        ctx.lineWidth = this.lineThickness;
        ctx.strokeStyle = this.hexColor;
        ctx.closePath();

        ctx.globalAlpha = 0.25;
        ctx.fillStyle = this.hexColor;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.stroke();
    }

    public getOrder(): number {
        return this.order;
    }
}
