import { CanvasRenderingContext } from '../scene/canvas-rendering-context';

const MIN_READABLE_FONT_SIZE_PX = 6;
const ELLIPSIS = '…';

export interface TextStyle {
    weight: number;
    /** Name of a CSS custom property, e.g. `--color-canvas-caption`. */
    color: string;
}

/** Single line of text in the font of the page. Too small to read, it is not drawn; too long, it is shortened. Sizes are in CSS px. */
export class TextPart {
    constructor(
        private readonly text: string,
        private readonly style: TextStyle,
    ) {}

    /** Draws the text to the right of `x`, with `y` in the middle of its height. */
    public draw(ctx: CanvasRenderingContext, x: number, y: number, fontSize: number, maxWidth: number = Infinity): void {
        if (fontSize < MIN_READABLE_FONT_SIZE_PX) {
            return;
        }

        this.setFont(ctx, fontSize);
        ctx.fillStyle = getComputedStyle(document.body).getPropertyValue(this.style.color);
        ctx.textBaseline = 'middle';
        ctx.fillText(this.getVisibleText(ctx, maxWidth), x, y);
    }

    public getWidth(ctx: CanvasRenderingContext, fontSize: number, maxWidth: number = Infinity): number {
        this.setFont(ctx, fontSize);

        return ctx.measureText(this.getVisibleText(ctx, maxWidth)).width;
    }

    private setFont(ctx: CanvasRenderingContext, fontSize: number): void {
        ctx.font = `${this.style.weight} ${fontSize}px ${getComputedStyle(document.body).fontFamily}`;
    }

    private getVisibleText(ctx: CanvasRenderingContext, maxWidth: number): string {
        if (ctx.measureText(this.text).width <= maxWidth) {
            return this.text;
        }

        let visibleText = this.text;

        while (visibleText.length > 0 && ctx.measureText(visibleText + ELLIPSIS).width > maxWidth) {
            visibleText = visibleText.slice(0, -1).trimEnd();
        }

        return visibleText + ELLIPSIS;
    }
}
