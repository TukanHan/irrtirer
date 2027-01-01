import { Bounds, CanvasColor, CanvasRenderingContext, Viewport } from 'active-canvas';

export const CONTOUR_THICKNESS_PX = 5;
export const FILL_OPACITY = 0.15;

const GLOW_SIZE_PX = 14;

const ACCENT_COLOR = new CanvasColor('var(--ids-color-accent)');
const GRADIENT_START_COLOR = new CanvasColor('light-dark(var(--ids-palette-azure-light-68), var(--ids-color-accent))');
const GRADIENT_END_COLOR = new CanvasColor('light-dark(var(--ids-palette-indigo-light-68), var(--ids-color-accent))');
const GLOW_COLOR = new CanvasColor('light-dark(transparent, color-mix(in srgb, var(--ids-color-accent) 22%, transparent))');

export function createAccentGradient(ctx: CanvasRenderingContext, viewport: Viewport, bounds: Bounds): CanvasGradient {
    const { x, y, width, height } = viewport.getViewportRect(bounds.toRect());

    const gradient = ctx.createLinearGradient(x, y, x + width, y + height);
    gradient.addColorStop(0, GRADIENT_START_COLOR.resolve());
    gradient.addColorStop(0.5, ACCENT_COLOR.resolve());
    gradient.addColorStop(1, GRADIENT_END_COLOR.resolve());

    return gradient;
}

/** Shadows ignore the scale of the context, so the size of the glow has to include it. */
export function setAccentGlow(ctx: CanvasRenderingContext): void {
    ctx.shadowColor = GLOW_COLOR.resolve();
    ctx.shadowBlur = GLOW_SIZE_PX * ctx.getTransform().a;
}
