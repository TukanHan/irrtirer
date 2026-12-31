import { inputBinding, signal, WritableSignal } from '@angular/core';
import { Bounds, CanvasRenderingContext, Rect, TransformedObject, Transition, Vector, Viewport } from 'active-canvas';
import { isPointInsidePolygon } from '../../../core/helpers/polygon/presence-in-polygon-helper';
import { TileModel } from '../../../core/models/mosaic-project.model';
import { TileHighlight } from './tile-highlight';

const FRAME_MARGIN_PX = 8;

/** Tile that gets a frame while it is selected or the pointer is over it, in the latter case with its name underneath. */
export class TileObject extends TransformedObject {
    protected readonly localBounds: Bounds;

    private readonly shape: Path2D;

    private highlight: Transition | null = null;

    private selection: Transition | null = null;

    private isSelected: boolean = false;

    private readonly highlightStrength = signal(0);

    private readonly selectionStrength = signal(0);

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

        if (isSelected && !this.selection) {
            this.selection = new Transition(() => this.requestRedraw());
            this.attachHighlight();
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
            this.attachHighlight();
        }

        this.highlight.switchTo(true);
    }

    private attachHighlight(): void {
        if (this.getAttachedHtml()) {
            return;
        }

        this.attachHtml(TileHighlight, [
            inputBinding('tileId', () => this.tile.id),
            inputBinding('highlightStrength', this.highlightStrength),
            inputBinding('selectionStrength', this.selectionStrength),
        ]);
    }

    public override onLeave(): void {
        this.highlight?.switchTo(false);
    }

    public override getHtmlArea(viewport: Viewport): Rect {
        const { x, y, width, height } = viewport.getViewportRect(this.getShapeArea());

        return {
            x: x - FRAME_MARGIN_PX,
            y: y - FRAME_MARGIN_PX,
            width: width + 2 * FRAME_MARGIN_PX,
            height: height + 2 * FRAME_MARGIN_PX,
        };
    }

    public override getHtmlOpacity(): number {
        return Math.max(this.highlightStrength(), this.selectionStrength());
    }

    public override drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.highlight) {
            this.updateStrength(this.highlightStrength, this.highlight);
        }

        if (this.selection) {
            this.selection.switchTo(this.isSelected && !this.isTooSmallForDetails(viewport));
            this.updateStrength(this.selectionStrength, this.selection);
        }

        super.drawObject(ctx, viewport);
    }

    private updateStrength(strength: WritableSignal<number>, transition: Transition): void {
        if (transition.isRunning()) {
            this.requestRedraw();
        }

        strength.set(transition.getStrength());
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
