import { Bounds, CanvasRenderingContext, IVector, TransformedObject } from 'active-canvas';

export class TileObject extends TransformedObject {
    protected readonly localBounds: Bounds;

    private readonly shape: Path2D;

    constructor(
        vertices: IVector[],
        private readonly hexColor: string,
        position: IVector,
        rotation: number = 0,
    ) {
        super(position, rotation);
        this.localBounds = Bounds.ofPoints(vertices);
        this.shape = TileObject.createShape(vertices);
    }

    private static createShape(vertices: IVector[]): Path2D {
        const shape = new Path2D();
        vertices.forEach(({ x, y }) => shape.lineTo(x, y));
        shape.closePath();

        return shape;
    }

    protected drawShape(ctx: CanvasRenderingContext): void {
        ctx.fillStyle = this.hexColor;
        ctx.fill(this.shape);
    }

    public getOrder(): number {
        return 100;
    }
}
