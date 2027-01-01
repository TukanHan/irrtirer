import { Bounds, CanvasRenderingContext, Viewport } from 'active-canvas';

export const CONTOUR_THICKNESS_PX = 5;
export const FILL_OPACITY = 0.15;

const GLOW_SIZE_PX = 14;

export function createAccentGradient(ctx: CanvasRenderingContext, viewport: Viewport, bounds: Bounds): CanvasGradient {
    const { x, y, width, height } = viewport.getViewportRect(bounds.toRect());
    const styles = getComputedStyle(document.body);

    const gradient = ctx.createLinearGradient(x, y, x + width, y + height);
    gradient.addColorStop(0, styles.getPropertyValue('--color-canvas-contour-start'));
    gradient.addColorStop(0.5, styles.getPropertyValue('--color-canvas-contour'));
    gradient.addColorStop(1, styles.getPropertyValue('--color-canvas-contour-end'));

    return gradient;
}

/** Shadows ignore the scale of the context, so the size of the glow has to include it. */
export function setAccentGlow(ctx: CanvasRenderingContext): void {
    ctx.shadowColor = getComputedStyle(document.body).getPropertyValue('--color-canvas-contour-glow');
    ctx.shadowBlur = GLOW_SIZE_PX * ctx.getTransform().a;
}
