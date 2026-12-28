import { Bounds, CanvasObject, CanvasRenderingContext, IVector, Vector, Viewport } from 'active-canvas';

const RADIUS: number = 7;
const HIGHLIGHTED_RADIUS: number = 10;
const GLOW_RADIUS: number = 16;
const GLOW_OPACITY: number = 0.35;
const HIT_RADIUS: number = 12;
const ORDER: number = 101;

export class VertexObject extends CanvasObject {
    private readonly bounds: Bounds;

    private isSelected: boolean = false;

    private isHovered: boolean = false;

    constructor(
        private readonly position: Vector,
        private hexColor: string,
        private readonly onClicked: () => void,
    ) {
        super();
        this.bounds = Bounds.ofPoints([position]);
    }

    public setSelected(isSelected: boolean): void {
        this.isSelected = isSelected;
        this.requestRedraw();
    }

    public setColor(hexColor: string): void {
        this.hexColor = hexColor;
        this.requestRedraw();
    }

    public override isHit(position: IVector, viewport: Viewport): boolean {
        return Vector.distance(position, viewport.getViewportPosition(this.position)) <= HIT_RADIUS;
    }

    public override onHover(): void {
        this.setHovered(true);
    }

    public override onLeave(): void {
        this.setHovered(false);
    }

    public override onClick(): void {
        this.onClicked();
    }

    private setHovered(isHovered: boolean): void {
        if (isHovered !== this.isHovered) {
            this.isHovered = isHovered;
            this.requestRedraw();
        }
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    public drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        const isHighlighted = this.isSelected || this.isHovered;
        ctx.fillStyle = this.hexColor;

        if (isHighlighted) {
            ctx.globalAlpha = GLOW_OPACITY;
            this.fillCircle(ctx, viewport, GLOW_RADIUS);
            ctx.globalAlpha = 1;
        }

        this.fillCircle(ctx, viewport, isHighlighted ? HIGHLIGHTED_RADIUS : RADIUS);
    }

    private fillCircle(ctx: CanvasRenderingContext, viewport: Viewport, radius: number): void {
        const x = viewport.getViewportXPosition(this.position.x);
        const y = viewport.getViewportYPosition(this.position.y);

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, 2 * Math.PI);
        ctx.fill();
    }

    public getOrder(): number {
        return ORDER;
    }
}
