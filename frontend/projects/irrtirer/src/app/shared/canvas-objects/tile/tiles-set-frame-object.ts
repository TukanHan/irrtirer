import { Bounds, CanvasObject, CanvasRenderingContext, FramePart, IVector, TextPart, Viewport } from 'active-canvas';
import { Rect } from '../../../core/models/math/rect.interface';
import { toViewportRect } from './viewport-rect';

const CORNER_RADIUS_TO_CAPTION_RATIO = 0.15;
const FONT_SIZE_TO_CAPTION_RATIO = 0.48;
const TEXT_CENTER_TO_CAPTION_RATIO = 0.65;
const COUNT_GAP_TO_FONT_RATIO = 0.5;

/** Rounded frame of a tiles set with its name and tiles count underneath. */
export class TilesSetFrameObject extends CanvasObject {
    private readonly bounds: Bounds;

    private readonly frame = new FramePart({ thickness: 1.5, color: '--color-canvas-frame' });

    private readonly name: TextPart;

    private readonly count: TextPart;

    constructor(
        name: string,
        tilesCount: number,
        private readonly frameArea: Rect,
        private readonly captionArea: Rect,
    ) {
        super();
        this.name = new TextPart(name, { weight: 400, color: '--color-canvas-caption' });
        this.count = new TextPart(tilesCount.toString(), { weight: 300, color: '--color-canvas-caption-muted' });
        this.bounds = Bounds.ofPoints([frameArea, captionArea].flatMap(TilesSetFrameObject.getOppositeCorners));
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
        const caption = toViewportRect(this.captionArea, viewport);

        this.frame.draw(ctx, toViewportRect(this.frameArea, viewport), caption.height * CORNER_RADIUS_TO_CAPTION_RATIO);
        this.drawCaption(ctx, caption);
    }

    private drawCaption(ctx: CanvasRenderingContext, { x, y, width, height }: Rect): void {
        const fontSize = height * FONT_SIZE_TO_CAPTION_RATIO;
        const textY = y + height * TEXT_CENTER_TO_CAPTION_RATIO;
        const countGap = fontSize * COUNT_GAP_TO_FONT_RATIO;
        const maxNameWidth = width - countGap - this.count.getWidth(ctx, fontSize);
        const nameWidth = this.name.getWidth(ctx, fontSize, maxNameWidth);

        this.name.draw(ctx, x, textY, fontSize, maxNameWidth);
        this.count.draw(ctx, x + nameWidth + countGap, textY, fontSize);
    }

    public getOrder(): number {
        return 50;
    }
}
