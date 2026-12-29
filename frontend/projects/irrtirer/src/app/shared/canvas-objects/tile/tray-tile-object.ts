import { CanvasRenderingContext, FramePart, IVector, Rect, TextPart, Transition, Vector, Viewport } from 'active-canvas';
import { PresenceInPoligonHelper } from '../../../core/helpers/polygon/presence-in-polygon-helper';
import { CORNER_RADIUS, FONT_SIZE, FRAME_PADDING, TEXT_CENTER } from './frame-sizes';
import { TileObject } from './tile-object';

/** Tile that gets a frame with its name underneath while the pointer is over it. */
export class TrayTileObject extends TileObject {
    private highlight: Transition | null = null;

    private readonly frame = new FramePart({ thickness: 1.5, color: '--color-canvas-tile-frame' });

    private readonly name: TextPart;

    private readonly frameScale: number;

    constructor(
        name: string,
        private readonly vertices: IVector[],
        hexColor: string,
        position: IVector,
    ) {
        super(vertices, hexColor, position);
        this.name = new TextPart(name, { weight: 400, color: '--color-canvas-caption' });
        this.frameScale = this.getShorterSide();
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
        const localPosition = Vector.sub(worldPosition, this.position);

        return PresenceInPoligonHelper.isPointInsidePolygon(this.vertices, localPosition);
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
        this.name.draw(ctx, frame.x, textY, FONT_SIZE * pxScale, frame.width);
    }

    private getFrameArea(): Rect {
        const { minX, minY, maxX, maxY } = this.getBounds();
        const padding = FRAME_PADDING * this.frameScale;

        return { x: minX - padding, y: minY - padding, width: maxX - minX + 2 * padding, height: maxY - minY + 2 * padding };
    }
}
