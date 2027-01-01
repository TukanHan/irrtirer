import { Bounds, CanvasObject, CanvasRenderingContext, Vector, Viewport } from 'active-canvas';
import { isPointInsidePolygon } from '../../../core/helpers/polygon/presence-in-polygon-helper';
import { CONTOUR_THICKNESS_PX, createAccentGradient, FILL_OPACITY, setAccentGlow } from './contour-look';

const SELECTED_CONTOUR_THICKNESS_PX = 7;
const SELECTED_FILL_OPACITY = 0.3;

export class ClosedContourObject extends CanvasObject {
    private readonly bounds: Bounds;

    constructor(
        private readonly vertices: Vector[],
        private readonly hexColor: string,
        private readonly isSelected: boolean = false,
        private readonly onClicked: (() => void) | null = null,
    ) {
        super();
        this.bounds = Bounds.ofPoints(vertices);
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    /** Without a handler of clicks the contour lets the pointer through. */
    public override isHit(position: Vector, viewport: Viewport): boolean {
        return this.onClicked !== null && isPointInsidePolygon(this.vertices, viewport.getWorldPosition(position));
    }

    public override onClick(): void {
        this.onClicked?.();
    }

    public override drawContent(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.vertices.length < 3) {
            return;
        }

        this.tracePath(ctx, viewport);
        this.drawFill(ctx);

        if (this.isSelected) {
            this.drawSelectedLine(ctx, viewport);
        } else {
            this.drawLine(ctx);
        }
    }

    private tracePath(ctx: CanvasRenderingContext, viewport: Viewport): void {
        ctx.beginPath();
        for (const { x, y } of this.vertices) {
            ctx.lineTo(viewport.getViewportXPosition(x), viewport.getViewportYPosition(y));
        }
        ctx.closePath();
    }

    private drawFill(ctx: CanvasRenderingContext): void {
        ctx.globalAlpha = this.isSelected ? SELECTED_FILL_OPACITY : FILL_OPACITY;
        ctx.fillStyle = this.hexColor;
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    private drawLine(ctx: CanvasRenderingContext): void {
        ctx.lineJoin = 'round';
        ctx.lineWidth = CONTOUR_THICKNESS_PX;
        ctx.strokeStyle = this.hexColor;
        ctx.stroke();
    }

    private drawSelectedLine(ctx: CanvasRenderingContext, viewport: Viewport): void {
        ctx.lineJoin = 'round';
        ctx.lineWidth = SELECTED_CONTOUR_THICKNESS_PX;
        ctx.strokeStyle = createAccentGradient(ctx, viewport, this.bounds);
        setAccentGlow(ctx);
        ctx.stroke();
    }
}
