import { inputBinding, outputBinding, signal } from '@angular/core';
import { Bounds, CanvasObject, CanvasRenderingContext, ObjectUi, Transition, Vector, Viewport } from 'active-canvas';
import { isPointInsidePolygon } from '../../../core/helpers/polygon/presence-in-polygon-helper';
import { CONTOUR_THICKNESS_PX, FILL_OPACITY } from './contour-look';
import { ContourUi } from './contour-ui';

const HOVERED_FILL_OPACITY = 0.25;

export class ClosedContourObject extends CanvasObject {
    private readonly bounds: Bounds;

    private readonly highlight = new Transition(() => this.requestRedraw());

    private readonly highlightStrength = signal(0);

    private readonly isSelected = signal(false);

    private isSelectionFrameShown: boolean = false;

    constructor(
        private readonly vertices: Vector[],
        private readonly hexColor: string,
        private readonly onClicked: (() => void) | null = null,
        private readonly name: string = '',
    ) {
        super();
        this.bounds = Bounds.ofPoints(vertices);
    }

    public setSelected(isSelected: boolean): void {
        if (isSelected === this.isSelected()) {
            return;
        }

        this.isSelected.set(isSelected);
        this.setSelectionFrameShown(true);
    }

    private setSelectionFrameShown(isShown: boolean): void {
        this.isSelectionFrameShown = isShown;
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

    public override createUi(): ObjectUi {
        return {
            component: ContourUi,
            bindings: [
                inputBinding('name', () => this.name),
                inputBinding('outline', () => this.vertices),
                inputBinding('highlightStrength', this.highlightStrength),
                inputBinding('selected', this.isSelected),
                outputBinding('disappeared', () => this.setSelectionFrameShown(false)),
            ],
        };
    }

    public override isUiShown(): boolean {
        return this.isSelectionFrameShown || this.isNameShown();
    }

    private isNameShown(): boolean {
        return this.name !== '' && this.highlightStrength() > 0;
    }

    public override drawContent(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.vertices.length < 3) {
            return;
        }

        this.updateHighlight();
        this.tracePath(ctx, viewport);
        this.drawFill(ctx);
        this.drawLine(ctx);
    }

    private updateHighlight(): void {
        if (this.highlight.isRunning()) {
            this.requestRedraw();
        }

        this.highlightStrength.set(this.highlight.getStrength());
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
        return FILL_OPACITY + (HOVERED_FILL_OPACITY - FILL_OPACITY) * this.highlightStrength();
    }

    private drawLine(ctx: CanvasRenderingContext): void {
        ctx.lineJoin = 'round';
        ctx.lineWidth = CONTOUR_THICKNESS_PX;
        ctx.strokeStyle = this.hexColor;
        ctx.stroke();
    }
}
