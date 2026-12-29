import { Size } from '../math/size.interface';
import { IVector } from '../math/vector.interface';
import { CanvasRenderingContext } from '../scene/canvas-rendering-context';

export interface FrameStyle {
    thickness: number;
    /** Name of a CSS custom property, e.g. `--color-canvas-frame`. */
    color: string;
}

/** Outline of a rectangle with rounded corners. Sizes are in CSS px. */
export class FramePart {
    constructor(private readonly style: FrameStyle) {}

    /** The position is the top left corner of the frame. */
    public draw(ctx: CanvasRenderingContext, { x, y, width, height }: IVector & Size, cornerRadius: number): void {
        ctx.beginPath();
        ctx.roundRect(x, y, width, height, cornerRadius);
        ctx.lineWidth = this.style.thickness;
        ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue(this.style.color);
        ctx.stroke();
    }
}
