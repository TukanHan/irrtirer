import { CanvasRenderingContext, IVector } from 'active-canvas';
import { truncateText } from '../../../core/helpers/text-helper';

const NAME_FONT_WEIGHT = 400;

/** Expects sizes in CSS px, `y` in the middle of the text. Shortens a name that does not fit and returns the width of the drawn text. */
export function drawCaptionName(ctx: CanvasRenderingContext, name: string, { x, y }: IVector, fontSize: number, maxWidth: number): number {
    const styles = getComputedStyle(document.body);
    const measureWidth = (text: string): number => ctx.measureText(text).width;

    ctx.font = `${NAME_FONT_WEIGHT} ${fontSize}px ${styles.fontFamily}`;
    ctx.fillStyle = styles.getPropertyValue('--color-canvas-caption');
    ctx.textBaseline = 'middle';

    const visibleName = truncateText(name, maxWidth, measureWidth);
    ctx.fillText(visibleName, x, y);

    return measureWidth(visibleName);
}
