import { Bounds, CanvasObject, CanvasRenderingContext, IVector, Vector, Viewport } from 'active-canvas';
import { truncateText } from '../../core/helpers/text-helper';
import { Rect } from '../../core/models/math/rect.interface';

const LINE_THICKNESS = 1.5;
const NAME_FONT_WEIGHT = 400;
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
        const styles = getComputedStyle(document.body);
        const caption = this.toViewportRect(this.caption, viewport);

        this.drawFrame(ctx, viewport, styles, caption.height * CORNER_RADIUS_TO_CAPTION_RATIO);

        if (caption.height * FONT_SIZE_TO_CAPTION_RATIO >= MIN_READABLE_FONT_SIZE) {
            this.drawCaption(ctx, caption, styles);
        }
    }

    private drawFrame(ctx: CanvasRenderingContext, viewport: Viewport, styles: CSSStyleDeclaration, cornerRadius: number): void {
        const { x, y, width, height } = this.toViewportRect(this.frame, viewport);

        ctx.beginPath();
        ctx.roundRect(x, y, width, height, cornerRadius);
        ctx.lineWidth = LINE_THICKNESS;
        ctx.strokeStyle = styles.getPropertyValue('--color-canvas-frame');
        ctx.stroke();
    }

    private drawCaption(ctx: CanvasRenderingContext, { x, y, width, height }: Rect, styles: CSSStyleDeclaration): void {
        const fontSize = height * FONT_SIZE_TO_CAPTION_RATIO;
        const nameFont = `${NAME_FONT_WEIGHT} ${fontSize}px ${styles.fontFamily}`;
        const countFont = `${COUNT_FONT_WEIGHT} ${fontSize}px ${styles.fontFamily}`;

        const count = this.tilesCount.toString();
        const countGap = fontSize * COUNT_GAP_TO_FONT_RATIO;
        const textY = y + height * TEXT_CENTER_TO_CAPTION_RATIO;
        const measureWidth = (text: string): number => ctx.measureText(text).width;

        ctx.textBaseline = 'middle';

        ctx.font = countFont;
        const countWidth = measureWidth(count);

        ctx.font = nameFont;
        const name = truncateText(this.name, width - countGap - countWidth, measureWidth);
        const nameWidth = measureWidth(name);
        ctx.fillStyle = styles.getPropertyValue('--color-canvas-caption');
        ctx.fillText(name, x, textY);

        ctx.font = countFont;
        ctx.fillStyle = styles.getPropertyValue('--color-canvas-caption-muted');
        ctx.fillText(count, x + nameWidth + countGap, textY);
    }

    private toViewportRect({ x, y, width, height }: Rect, viewport: Viewport): Rect {
        const start = viewport.getViewportPosition(new Vector(x, y));
        const end = viewport.getViewportPosition(new Vector(x + width, y + height));

        return { x: start.x, y: start.y, width: end.x - start.x, height: end.y - start.y };
    }

    public getOrder(): number {
        return 50;
    }
}
