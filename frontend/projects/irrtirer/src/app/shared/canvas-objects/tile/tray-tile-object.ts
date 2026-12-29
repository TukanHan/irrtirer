import { CanvasRenderingContext, FramePart, IVector, Rect, TextPart, Transition, Viewport } from 'active-canvas';
import {
    CORNER_RADIUS_TO_CAPTION_RATIO,
    FONT_SIZE_TO_CAPTION_RATIO,
    FRAME_PADDING_TO_CAPTION_RATIO,
    TEXT_CENTER_TO_CAPTION_RATIO,
} from './caption-proportions';
import { TileObject } from './tile-object';

const CAPTION_TO_TILE_RATIO = 0.25;

/** Tile that gets a frame with its name underneath while the pointer is over it. */
export class TrayTileObject extends TileObject {
    private highlight: Transition | null = null;

    private readonly frame = new FramePart({ thickness: 1.5, color: '--color-canvas-frame' });

    private readonly name: TextPart;

    constructor(name: string, vertices: IVector[], hexColor: string, position: IVector) {
        super(vertices, hexColor, position);
        this.name = new TextPart(name, { weight: 400, color: '--color-canvas-caption' });
    }

    public override isHit(position: IVector, viewport: Viewport): boolean {
        const { minX, minY, maxX, maxY } = this.getBounds();
        const x = viewport.getWorldXPosition(position.x);
        const y = viewport.getWorldYPosition(position.y);

        return x >= minX && x <= maxX && y >= minY && y <= maxY;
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
        const frameArea = this.getFrameArea();
        const caption = viewport.getViewportRect(this.getCaptionArea(frameArea));
        const textY = caption.y + caption.height * TEXT_CENTER_TO_CAPTION_RATIO;

        this.frame.draw(ctx, viewport.getViewportRect(frameArea), caption.height * CORNER_RADIUS_TO_CAPTION_RATIO);
        this.name.draw(ctx, caption.x, textY, caption.height * FONT_SIZE_TO_CAPTION_RATIO, caption.width);
    }

    private getFrameArea(): Rect {
        const { minX, minY, maxX, maxY } = this.getBounds();
        const padding = this.getCaptionHeight() * FRAME_PADDING_TO_CAPTION_RATIO;

        return { x: minX - padding, y: minY - padding, width: maxX - minX + 2 * padding, height: maxY - minY + 2 * padding };
    }

    private getCaptionArea({ x, y, width, height }: Rect): Rect {
        return { x, y: y + height, width, height: this.getCaptionHeight() };
    }

    private getCaptionHeight(): number {
        const { minX, minY, maxX, maxY } = this.getBounds();

        return Math.min(maxX - minX, maxY - minY) * CAPTION_TO_TILE_RATIO;
    }
}
