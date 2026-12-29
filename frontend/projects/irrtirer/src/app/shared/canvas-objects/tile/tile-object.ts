import { Bounds, CanvasRenderingContext, FramePart, IVector, Rect, TextPart, TransformedObject, Transition, Viewport } from 'active-canvas';
import { PresenceInPoligonHelper } from '../../../core/helpers/polygon/presence-in-polygon-helper';
import { CORNER_RADIUS, FONT_SIZE, FRAME_PADDING, TEXT_CENTER } from './frame-sizes';

/** Tile that, when it has a name, gets a frame with the name underneath while the pointer is over it. */
export class TileObject extends TransformedObject {
    protected readonly localBounds: Bounds;

    private readonly shape: Path2D;

    private readonly frame = new FramePart({ thickness: 1.5, color: '--color-canvas-tile-frame' });

    private readonly name: TextPart | null;

    private readonly frameScale: number;

    private highlight: Transition | null = null;

    constructor(
        private readonly vertices: IVector[],
        private readonly hexColor: string,
        position: IVector,
        rotation: number = 0,
        name: string | null = null,
    ) {
        super(position, rotation);
        this.localBounds = Bounds.ofPoints(vertices);
        this.shape = TileObject.createShape(vertices);
        this.name = name ? new TextPart(name, { weight: 400, color: '--color-canvas-caption' }) : null;
        this.frameScale = this.getShorterSide();
    }

    private static createShape(vertices: IVector[]): Path2D {
        const shape = new Path2D();
        vertices.forEach(({ x, y }) => shape.lineTo(x, y));
        shape.closePath();

        return shape;
    }

    private getShorterSide(): number {
        const { minX, minY, maxX, maxY } = this.localBounds;

        return Math.min(maxX - minX, maxY - minY);
    }

    public override isHit(position: IVector, viewport: Viewport): boolean {
        if (!this.name) {
            return false;
        }

        const worldPosition = viewport.getWorldPosition(position);

        return this.isInBounds(worldPosition) && this.isInShape(worldPosition);
    }

    private isInBounds({ x, y }: IVector): boolean {
        const { minX, minY, maxX, maxY } = this.getBounds();

        return x >= minX && x <= maxX && y >= minY && y <= maxY;
    }

    private isInShape(worldPosition: IVector): boolean {
        return PresenceInPoligonHelper.isPointInsidePolygon(this.vertices, this.getLocalPosition(worldPosition));
    }

    public override onHover(): void {
        this.highlight ??= new Transition(() => this.requestRedraw());
        this.highlight.switchTo(true);
    }

    public override onLeave(): void {
        this.highlight?.switchTo(false);
    }

    public override drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.highlight) {
            this.drawHighlight(ctx, viewport, this.highlight);
        }

        super.drawObject(ctx, viewport);
    }

    private drawHighlight(ctx: CanvasRenderingContext, viewport: Viewport, highlight: Transition): void {
        if (highlight.isRunning()) {
            this.requestRedraw();
        }

        const strength = highlight.getStrength();
        if (strength > 0) {
            ctx.globalAlpha = strength;
            this.drawFrame(ctx, viewport);
            ctx.globalAlpha = 1;
        }
    }

    private drawFrame(ctx: CanvasRenderingContext, viewport: Viewport): void {
        const frame = viewport.getViewportRect(this.getFrameArea());
        const pxScale = viewport.getViewportLength(this.frameScale);
        const textY = frame.y + frame.height + TEXT_CENTER * pxScale;

        this.frame.draw(ctx, frame, CORNER_RADIUS * pxScale);
        this.name?.draw(ctx, frame.x, textY, FONT_SIZE * pxScale, frame.width);
    }

    private getFrameArea(): Rect {
        const { minX, minY, maxX, maxY } = this.getBounds();
        const padding = FRAME_PADDING * this.frameScale;

        return { x: minX - padding, y: minY - padding, width: maxX - minX + 2 * padding, height: maxY - minY + 2 * padding };
    }

    protected drawShape(ctx: CanvasRenderingContext): void {
        ctx.fillStyle = this.hexColor;
        ctx.fill(this.shape);
    }

    public getOrder(): number {
        return 100;
    }
}
