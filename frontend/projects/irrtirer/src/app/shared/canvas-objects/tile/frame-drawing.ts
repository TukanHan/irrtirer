import { CanvasRenderingContext, Viewport } from 'active-canvas';
import { Rect } from '../../../core/models/math/rect.interface';

const LINE_THICKNESS = 1.5;

/** Expects the frame in CSS px. */
export function drawFrame(ctx: CanvasRenderingContext, { x, y, width, height }: Rect, cornerRadius: number): void {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, cornerRadius);
    ctx.lineWidth = LINE_THICKNESS;
    ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue('--color-canvas-frame');
    ctx.stroke();
}

export function toViewportRect({ x, y, width, height }: Rect, viewport: Viewport): Rect {
    const startX = viewport.getViewportXPosition(x);
    const startY = viewport.getViewportYPosition(y);
    const endX = viewport.getViewportXPosition(x + width);
    const endY = viewport.getViewportYPosition(y + height);

    return { x: startX, y: startY, width: endX - startX, height: endY - startY };
}
