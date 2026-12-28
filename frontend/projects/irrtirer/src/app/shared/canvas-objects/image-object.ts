import { Bounds, CanvasRenderingContext, IVector, Size, TransformedObject } from 'active-canvas';

export class ImageObject extends TransformedObject {
    protected readonly localBounds: Bounds;

    constructor(
        private readonly image: HTMLImageElement,
        position: IVector,
        public readonly size: Size,
        private readonly order: number = 0,
    ) {
        super(position);
        this.localBounds = new Bounds(-size.width / 2, -size.height / 2, size.width / 2, size.height / 2);
    }

    public getOrder(): number {
        return this.order;
    }

    protected drawShape(ctx: CanvasRenderingContext): void {
        const { width, height } = this.size;
        ctx.drawImage(this.image, -width / 2, -height / 2, width, height);
    }
}
