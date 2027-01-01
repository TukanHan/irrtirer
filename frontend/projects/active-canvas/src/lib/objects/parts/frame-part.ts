import { Rect } from '../../geometry/rect';
import { CanvasColor } from '../base/canvas-color';
import { CanvasRenderingContext } from '../base/canvas-rendering-context';

export interface FrameStyle {
    thickness: number;
    color: CanvasColor;
}

/** Outline of a rectangle with rounded corners. Sizes are in CSS px. */
export class FramePart {
    constructor(private readonly style: FrameStyle) {}

    public draw(ctx: CanvasRenderingContext, { x, y, width, height }: Rect, cornerRadius: number): void {
        ctx.beginPath();
        ctx.roundRect(x, y, width, height, cornerRadius);
        ctx.lineWidth = this.style.thickness;
        ctx.strokeStyle = this.style.color.resolve();
        ctx.stroke();
    }
}
