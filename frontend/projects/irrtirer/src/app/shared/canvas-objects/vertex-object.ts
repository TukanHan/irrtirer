import { Bounds, CanvasObject, CanvasRenderingContext, IVector, Transition, Vector, Viewport } from 'active-canvas';

const RADIUS: number = 7;
const HIGHLIGHTED_RADIUS: number = 10;
const GLOW_RADIUS: number = 16;
const GLOW_OPACITY: number = 0.35;
const HIT_RADIUS: number = 12;
const ORDER: number = 101;

export class VertexObject extends CanvasObject {
    private readonly bounds: Bounds;

    private readonly highlight = new Transition();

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
        this.updateHighlight();
    }

    public setColor(hexColor: string): void {
        this.hexColor = hexColor;
        this.requestRedraw();
    }

    public override isHit(position: IVector, viewport: Viewport): boolean {
        return Vector.distance(position, viewport.getViewportPosition(this.position)) <= HIT_RADIUS;
    }

    public override onHover(): void {
        this.isHovered = true;
        this.updateHighlight();
    }

    public override onLeave(): void {
        this.isHovered = false;
        this.updateHighlight();
    }

    public override onClick(): void {
        this.onClicked();
    }

    private updateHighlight(): void {
        const isHighlighted = this.isSelected || this.isHovered;

        if (isHighlighted !== this.highlight.isOn()) {
            this.highlight.switchTo(isHighlighted);
            this.requestRedraw();
        }
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    public drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.highlight.isRunning()) {
            this.requestRedraw();
        }

        const strength = this.highlight.getStrength();
        ctx.fillStyle = this.hexColor;

        if (strength > 0) {
            ctx.globalAlpha = GLOW_OPACITY * strength;
            this.fillCircle(ctx, viewport, RADIUS + (GLOW_RADIUS - RADIUS) * strength);
            ctx.globalAlpha = 1;
        }

        this.fillCircle(ctx, viewport, RADIUS + (HIGHLIGHTED_RADIUS - RADIUS) * strength);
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
