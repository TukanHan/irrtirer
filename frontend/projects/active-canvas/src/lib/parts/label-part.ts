import { CanvasRenderingContext } from '../scene/canvas-rendering-context';
import { TextPart } from './text-part';

const FONT_SIZE = 12;
const HEIGHT = 24;
const HORIZONTAL_PADDING = 8;
const BORDER_THICKNESS = 1;
const SHADOWS = [
    { offsetY: 12, blur: 24 },
    { offsetY: 1, blur: 2 },
];

/** Colors are names of CSS custom properties, e.g. `--color-canvas-label`. */
export interface LabelStyle {
    textColor: string;
    backgroundColor: string;
    borderColor: string;
    shadowColor: string;
    cornerRadius: number;
}

/** Short text on its own background, readable over anything. Sizes are in CSS px. */
export class LabelPart {
    private readonly text: TextPart;

    constructor(
        text: string,
        private readonly style: LabelStyle,
    ) {
        this.text = new TextPart(text, { weight: 400, color: style.textColor });
    }

    /** Draws the label below `top`, with `centerX` in the middle of its width. */
    public draw(ctx: CanvasRenderingContext, centerX: number, top: number): void {
        const textWidth = this.text.getWidth(ctx, FONT_SIZE);
        const textX = centerX - textWidth / 2;

        this.drawBackground(ctx, textX - HORIZONTAL_PADDING, top, textWidth + 2 * HORIZONTAL_PADDING);
        this.text.draw(ctx, textX, top + HEIGHT / 2, FONT_SIZE);
    }

    private drawBackground(ctx: CanvasRenderingContext, x: number, y: number, width: number): void {
        const pageStyle = getComputedStyle(document.body);

        ctx.beginPath();
        ctx.roundRect(x, y, width, HEIGHT, this.style.cornerRadius);
        ctx.fillStyle = pageStyle.getPropertyValue(this.style.backgroundColor);
        this.fillWithShadows(ctx, pageStyle.getPropertyValue(this.style.shadowColor));
        ctx.lineWidth = BORDER_THICKNESS;
        ctx.strokeStyle = pageStyle.getPropertyValue(this.style.borderColor);
        ctx.stroke();
    }

    private fillWithShadows(ctx: CanvasRenderingContext, shadowColor: string): void {
        const pixelScale = ctx.getTransform().a;

        ctx.shadowColor = shadowColor;
        for (const { offsetY, blur } of SHADOWS) {
            ctx.shadowOffsetY = offsetY * pixelScale;
            ctx.shadowBlur = blur * pixelScale;
            ctx.fill();
        }
        ctx.shadowColor = 'transparent';
    }
}
