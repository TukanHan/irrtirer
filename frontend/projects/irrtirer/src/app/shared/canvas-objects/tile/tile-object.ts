import { inputBinding } from '@angular/core';
import { Bounds, CanvasRenderingContext, FramePart, Rect, TransformedObject, Transition, Vector, Viewport } from 'active-canvas';
import { isPointInsidePolygon } from '../../../core/helpers/polygon/presence-in-polygon-helper';
import { TileModel } from '../../../core/models/mosaic-project.model';
import { TileLabel } from './tile-label';

const FRAME_MARGIN_PX = 8;
const FRAME_CORNER_RADIUS_PX = 6;

/** Tile that gets a frame with a label with its name underneath while the pointer is over it. */
export class TileObject extends TransformedObject {
    protected readonly localBounds: Bounds;

    private readonly shape: Path2D;

    private readonly frame = new FramePart({ thickness: 1.5, color: '--color-canvas-tile-frame' });

    private readonly selectedFrame = new FramePart({ thickness: 1.5, color: '--color-canvas-tile-frame-selected' });

    private highlight: Transition | null = null;

    private selection: Transition | null = null;

    private isSelected: boolean = false;

    constructor(
        private readonly tile: TileModel,
        position: Vector,
        rotation: number = 0,
    ) {
        super(position, rotation);
        this.localBounds = Bounds.ofPoints(tile.vertices);
        this.shape = TileObject.createShape(tile.vertices);
    }

    private static createShape(vertices: Vector[]): Path2D {
        const shape = new Path2D();
        vertices.forEach(({ x, y }) => shape.lineTo(x, y));
        shape.closePath();

        return shape;
    }

    public setSelected(isSelected: boolean): void {
        this.isSelected = isSelected;

        if (isSelected) {
            this.selection ??= new Transition(() => this.requestRedraw());
        }

        this.requestRedraw();
    }

    public override isHit(position: Vector, viewport: Viewport): boolean {
        const worldPosition = viewport.getWorldPosition(position);

        return this.isInBounds(worldPosition) && this.isInShape(worldPosition);
    }

    private isInBounds({ x, y }: Vector): boolean {
        const { minX, minY, maxX, maxY } = this.getBounds();

        return x >= minX && x <= maxX && y >= minY && y <= maxY;
    }

    private isInShape(worldPosition: Vector): boolean {
        return isPointInsidePolygon(this.tile.vertices, this.getLocalPosition(worldPosition));
    }

    public override onHover(): void {
        if (!this.highlight) {
            this.highlight = new Transition(() => this.requestRedraw());
            this.attachHtml(TileLabel, [inputBinding('tileId', () => this.tile.id)]);
        }

        this.highlight.switchTo(true);
    }

    public override onLeave(): void {
        this.highlight?.switchTo(false);
    }

    public override getHtmlArea(viewport: Viewport): Rect {
        return this.getFrameRect(viewport);
    }

    public override getHtmlOpacity(): number {
        return this.highlight?.getStrength() ?? 0;
    }

    public override drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.highlight) {
            this.drawHighlight(ctx, viewport, this.highlight);
        }

        if (this.selection) {
            this.drawSelection(ctx, viewport, this.selection);
        }

        super.drawObject(ctx, viewport);
    }

    private drawHighlight(ctx: CanvasRenderingContext, viewport: Viewport, highlight: Transition): void {
        this.drawWithTransition(ctx, highlight, () => {
            this.frame.draw(ctx, this.getFrameRect(viewport), FRAME_CORNER_RADIUS_PX);
        });
    }

    private drawSelection(ctx: CanvasRenderingContext, viewport: Viewport, selection: Transition): void {
        selection.switchTo(this.isSelected && !this.isTooSmallForDetails(viewport));

        this.drawWithTransition(ctx, selection, () => {
            this.selectedFrame.draw(ctx, this.getFrameRect(viewport), FRAME_CORNER_RADIUS_PX);
        });
    }

    private drawWithTransition(ctx: CanvasRenderingContext, transition: Transition, draw: () => void): void {
        if (transition.isRunning()) {
            this.requestRedraw();
        }

        const strength = transition.getStrength();
        if (strength > 0) {
            ctx.globalAlpha = strength;
            draw();
            ctx.globalAlpha = 1;
        }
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

        return Bounds.ofPoints(worldVertices).toRect();
    }

    protected drawShape(ctx: CanvasRenderingContext): void {
        ctx.fillStyle = this.tile.color;
        ctx.fill(this.shape);
    }
}
