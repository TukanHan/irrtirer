import { Bounds, CanvasObject, CanvasRenderingContext, IVector, Viewport } from 'active-canvas';
import { Rect } from '../../../core/models/math/rect.interface';
import { drawCaptionName } from './caption-drawing';
import { drawFrame, toViewportRect } from './frame-drawing';

const COUNT_FONT_WEIGHT = 300;
const MIN_READABLE_FONT_SIZE = 6;

const CORNER_RADIUS_TO_CAPTION_RATIO = 0.15;
const FONT_SIZE_TO_CAPTION_RATIO = 0.48;
const TEXT_CENTER_TO_CAPTION_RATIO = 0.65;
const COUNT_GAP_TO_FONT_RATIO = 0.5;

/** Rounded frame of a tiles set with its name and tiles count underneath. */
export class TilesSetFrameObject extends CanvasObject {
    private readonly bounds: Bounds;

    constructor(
        private readonly name: string,
        private readonly tilesCount: number,
        private readonly frame: Rect,
        private readonly caption: Rect,
    ) {
        super();
        this.bounds = Bounds.ofPoints([frame, caption].flatMap(TilesSetFrameObject.getOppositeCorners));
    }

    private static getOppositeCorners({ x, y, width, height }: Rect): IVector[] {
        return [
            { x, y },
            { x: x + width, y: y + height },
        ];
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    public drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        const caption = toViewportRect(this.caption, viewport);
        const fontSize = caption.height * FONT_SIZE_TO_CAPTION_RATIO;

        drawFrame(ctx, toViewportRect(this.frame, viewport), caption.height * CORNER_RADIUS_TO_CAPTION_RATIO);

        if (fontSize >= MIN_READABLE_FONT_SIZE) {
            this.drawCaption(ctx, caption, fontSize);
        }
    }

    private drawCaption(ctx: CanvasRenderingContext, { x, y, width, height }: Rect, fontSize: number): void {
        const styles = getComputedStyle(document.body);
        const countFont = `${COUNT_FONT_WEIGHT} ${fontSize}px ${styles.fontFamily}`;
        const count = this.tilesCount.toString();
        const countGap = fontSize * COUNT_GAP_TO_FONT_RATIO;
        const textY = y + height * TEXT_CENTER_TO_CAPTION_RATIO;

        ctx.font = countFont;
        const countWidth = ctx.measureText(count).width;

        const nameWidth = drawCaptionName(ctx, this.name, { x, y: textY }, fontSize, width - countGap - countWidth);

        ctx.font = countFont;
        ctx.fillStyle = styles.getPropertyValue('--color-canvas-caption-muted');
        ctx.fillText(count, x + nameWidth + countGap, textY);
    }

    public getOrder(): number {
        return 50;
    }
}
