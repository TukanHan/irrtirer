import { Bounds, CanvasRenderingContext, FramePart, IVector, Rect, TextPart, TransformedObject, Transition, Viewport } from 'active-canvas';
import { PresenceInPoligonHelper } from '../../../core/helpers/polygon/presence-in-polygon-helper';
import { TileModel } from '../../../core/models/mosaic-project.model';
import { FONT_SIZE, TEXT_CENTER } from './frame-sizes';

const NAME_LENGTH = 8;
const FRAME_MARGIN_PX = 8;
const FRAME_CORNER_RADIUS_PX = 6;

/** Tile that gets a frame with its name underneath while the pointer is over it. */
export class TileObject extends TransformedObject {
    protected readonly localBounds: Bounds;

    private readonly shape: Path2D;

    private readonly frame = new FramePart({ thickness: 1.5, color: '--color-canvas-tile-frame' });

    private readonly name: TextPart;

    private readonly frameScale: number;

    private highlight: Transition | null = null;

    constructor(
        private readonly tile: TileModel,
        position: IVector,
        rotation: number = 0,
    ) {
        super(position, rotation);
        this.localBounds = Bounds.ofPoints(tile.vertices);
        this.shape = TileObject.createShape(tile.vertices);
        this.name = new TextPart(tile.id.slice(0, NAME_LENGTH), { weight: 400, color: '--color-canvas-caption' });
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
        const worldPosition = viewport.getWorldPosition(position);

        return this.isInBounds(worldPosition) && this.isInShape(worldPosition);
    }

    private isInBounds({ x, y }: IVector): boolean {
        const { minX, minY, maxX, maxY } = this.getBounds();

        return x >= minX && x <= maxX && y >= minY && y <= maxY;
    }

    private isInShape(worldPosition: IVector): boolean {
        return PresenceInPoligonHelper.isPointInsidePolygon(this.tile.vertices, this.getLocalPosition(worldPosition));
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
        const frame = this.getFrameRect(viewport);
        const pxScale = viewport.getViewportLength(this.frameScale);
        const textY = frame.y + frame.height + TEXT_CENTER * pxScale;

        this.frame.draw(ctx, frame, FRAME_CORNER_RADIUS_PX);
        this.name.draw(ctx, frame.x, textY, FONT_SIZE * pxScale, frame.width);
    }

    private getFrameRect(viewport: Viewport): Rect {
        const { x, y, width, height } = viewport.getViewportRect(this.getShapeArea());

        return {
            x: x - FRAME_MARGIN_PX,
            y: y - FRAME_MARGIN_PX,
            width: width + 2 * FRAME_MARGIN_PX,
            height: height + 2 * FRAME_MARGIN_PX,
        };
    }

    private getShapeArea(): Rect {
        const worldVertices = this.tile.vertices.map((vertex) => this.getWorldPosition(vertex));
        const { minX, minY, maxX, maxY } = Bounds.ofPoints(worldVertices);

        return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
    }

    protected drawShape(ctx: CanvasRenderingContext): void {
        ctx.fillStyle = this.tile.color;
        ctx.fill(this.shape);
    }

    public getOrder(): number {
        return 100;
    }
}
