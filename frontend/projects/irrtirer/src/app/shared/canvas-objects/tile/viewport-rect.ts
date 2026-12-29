import { Viewport } from 'active-canvas';
import { Rect } from '../../../core/models/math/rect.interface';

export function toViewportRect({ x, y, width, height }: Rect, viewport: Viewport): Rect {
    const startX = viewport.getViewportXPosition(x);
    const startY = viewport.getViewportYPosition(y);
    const endX = viewport.getViewportXPosition(x + width);
    const endY = viewport.getViewportYPosition(y + height);

    return { x: startX, y: startY, width: endX - startX, height: endY - startY };
}
