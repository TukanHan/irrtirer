import { CanvasRenderingContext, IVector, Transition, Viewport } from 'active-canvas';
import { Rect } from '../../core/models/math/rect.interface';
import { drawFrame, toViewportRect } from '../../shared/canvas-objects/frame-drawing';
import { TileObject } from '../../shared/canvas-objects/tile-object';

const PADDING_TO_TILE_RATIO = 0.15;

/** Tile that gets a frame while the pointer is over it. */
export class TrayTileObject extends TileObject {
    private highlight: Transition | null = null;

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
            const padding = this.getFramePadding();
            const frame = toViewportRect(this.getFrame(padding), viewport);
            const cornerRadius = viewport.getViewportXPosition(padding) - viewport.getViewportXPosition(0);

            ctx.globalAlpha = strength;
            drawFrame(ctx, frame, cornerRadius);
            ctx.globalAlpha = 1;
        }
    }

    private getFramePadding(): number {
        const { minX, minY, maxX, maxY } = this.getBounds();

        return Math.min(maxX - minX, maxY - minY) * PADDING_TO_TILE_RATIO;
    }

    private getFrame(padding: number): Rect {
        const { minX, minY, maxX, maxY } = this.getBounds();

        return { x: minX - padding, y: minY - padding, width: maxX - minX + 2 * padding, height: maxY - minY + 2 * padding };
    }
}
