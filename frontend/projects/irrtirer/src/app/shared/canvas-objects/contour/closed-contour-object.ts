import { Bounds, CanvasObject, CanvasRenderingContext, Transition, Vector, Viewport } from 'active-canvas';
import { isPointInsidePolygon } from '../../../core/helpers/polygon/presence-in-polygon-helper';
import { CONTOUR_THICKNESS_PX, createAccentGradient, FILL_OPACITY, setAccentGlow } from './contour-look';

const SELECTED_CONTOUR_THICKNESS_PX = 7;
const HOVERED_FILL_OPACITY = 0.25;

export class ClosedContourObject extends CanvasObject {
    private readonly bounds: Bounds;

    private isSelected: boolean = false;

    private readonly highlight = new Transition(() => this.requestRedraw());

    constructor(
        private readonly vertices: Vector[],
        private readonly hexColor: string,
        private readonly onClicked: (() => void) | null = null,
    ) {
        super();
        this.bounds = Bounds.ofPoints(vertices);
    }

    public setSelected(isSelected: boolean): void {
        this.isSelected = isSelected;
        this.requestRedraw();
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    /** Without a handler of clicks the contour lets the pointer through. */
    public override isHit(position: Vector, viewport: Viewport): boolean {
        return this.onClicked !== null && isPointInsidePolygon(this.vertices, viewport.getWorldPosition(position));
    }

    public override onHover(): void {
        this.highlight.switchTo(true);
    }

    public override onLeave(): void {
        this.highlight.switchTo(false);
    }

    public override onClick(): void {
        this.onClicked?.();
    }

    public override drawContent(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.vertices.length < 3) {
            return;
        }

        if (this.highlight.isRunning()) {
            this.requestRedraw();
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
        ctx.globalAlpha = this.getFillOpacity();
        ctx.fillStyle = this.hexColor;
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    private getFillOpacity(): number {
        return FILL_OPACITY + (HOVERED_FILL_OPACITY - FILL_OPACITY) * this.highlight.getStrength();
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
