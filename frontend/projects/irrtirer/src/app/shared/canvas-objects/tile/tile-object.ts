import { inputBinding, signal, WritableSignal } from '@angular/core';
import { Bounds, CanvasRenderingContext, ObjectHtml, Rect, TransformedObject, Transition, Vector, Viewport } from 'active-canvas';
import { isPointInsidePolygon } from '../../../core/helpers/polygon/presence-in-polygon-helper';
import { TileModel } from '../../../core/models/mosaic-project.model';
import { TileHighlight } from './tile-highlight';

const PREVIEWED_AREA_RATIO = 2;

/** Tile that gets a frame with its name while the pointer is over it and a line along its edge while it is selected. */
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
        }

        this.requestRedraw();
    }

    /** World area to show when the view travels to the tile. */
    public getPreviewedArea(): Bounds {
        return this.getBounds().scaledBy(PREVIEWED_AREA_RATIO);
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
        this.highlight ??= new Transition(() => this.requestRedraw());
        this.highlight.switchTo(true);
    }

    public override onLeave(): void {
        this.highlight?.switchTo(false);
    }

    public override createHtml(): ObjectHtml {
        const outline = this.getWorldVertices();

        return {
            component: TileHighlight,
            bindings: [
                inputBinding('tileId', () => this.tile.id),
                inputBinding('outline', () => outline),
                inputBinding('highlightStrength', this.highlightStrength),
                inputBinding('selectionStrength', this.selectionStrength),
            ],
        };
    }

    public override getHtmlArea(viewport: Viewport): Rect {
        return viewport.getViewportRect(this.getShapeArea());
    }

    public override isHtmlShown(): boolean {
        return this.highlightStrength() > 0 || this.selectionStrength() > 0;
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
        return Bounds.ofPoints(this.getWorldVertices()).toRect();
    }

    private getWorldVertices(): Vector[] {
        return this.tile.vertices.map((vertex) => this.getWorldPosition(vertex));
    }

    protected drawShape(ctx: CanvasRenderingContext): void {
        ctx.fillStyle = this.tile.color;
        ctx.fill(this.shape);
    }
}
