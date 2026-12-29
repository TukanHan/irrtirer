import { Rect } from '../math/rect.interface';
import { CanvasRenderingContext } from '../scene/canvas-rendering-context';

export interface FrameStyle {
    thickness: number;
    /** Name of a CSS custom property, e.g. `--color-canvas-frame`. */
    color: string;
}

/** Outline of a rectangle with rounded corners. Sizes are in CSS px. */
export class FramePart {
    constructor(private readonly style: FrameStyle) {}

    public draw(ctx: CanvasRenderingContext, { x, y, width, height }: Rect, cornerRadius: number): void {
        ctx.beginPath();
        ctx.roundRect(x, y, width, height, cornerRadius);
        ctx.lineWidth = this.style.thickness;
        ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue(this.style.color);
        ctx.stroke();
    }
}
