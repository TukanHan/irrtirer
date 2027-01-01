import { Bounds, CanvasColor, CanvasObject, CanvasRenderingContext, FramePart, Rect, TextPart, Viewport } from 'active-canvas';
import { CAPTION_HEIGHT, CORNER_RADIUS, FONT_SIZE, TEXT_CENTER, TEXT_GAP } from './frame-sizes';

const FRAME_COLOR = new CanvasColor('oklch(from var(--color-canvas) calc(l + var(--ids-theme-sign) * 0.12) c h)');
const NAME_COLOR = new CanvasColor('var(--ids-color-text-secondary)');
const COUNT_COLOR = new CanvasColor('var(--ids-color-text-muted)');

const MIN_READABLE_FONT_SIZE_PX = 6;

/** Rounded frame of a tiles set with its name and tiles count underneath. */
export class TilesSetFrameObject extends CanvasObject {
    private readonly bounds: Bounds;

    private readonly frame = new FramePart({ thickness: 2, color: FRAME_COLOR });

    private readonly name: TextPart;

    private readonly count: TextPart;

    constructor(
        name: string,
        tilesCount: number,
        private readonly frameArea: Rect,
        private readonly frameScale: number,
    ) {
        super();
        this.name = new TextPart(name, { weight: 400, color: NAME_COLOR });
        this.count = new TextPart(tilesCount.toString(), { weight: 300, color: COUNT_COLOR });
        this.bounds = this.calculateBounds();
    }

    private calculateBounds(): Bounds {
        const { x, y, width, height } = this.frameArea;

        return new Bounds(x, y, x + width, y + height + CAPTION_HEIGHT * this.frameScale);
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    public override drawContent(ctx: CanvasRenderingContext, viewport: Viewport): void {
        const frame = viewport.getViewportRect(this.frameArea);
        const pxScale = viewport.getViewportLength(this.frameScale);

        this.frame.draw(ctx, frame, CORNER_RADIUS * pxScale);
        this.drawCaption(ctx, frame, pxScale);
    }

    private drawCaption(ctx: CanvasRenderingContext, { x, y, width, height }: Rect, pxScale: number): void {
        const fontSize = FONT_SIZE * pxScale;
        if (fontSize < MIN_READABLE_FONT_SIZE_PX) {
            return;
        }

        const textGap = TEXT_GAP * pxScale;
        const textY = y + height + TEXT_CENTER * pxScale;
        const maxNameWidth = width - textGap - this.count.getWidth(ctx, fontSize);
        const nameWidth = this.name.getWidth(ctx, fontSize, maxNameWidth);

        this.name.draw(ctx, x, textY, fontSize, maxNameWidth);
        this.count.draw(ctx, x + nameWidth + textGap, textY, fontSize);
    }
}
