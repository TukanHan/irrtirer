import { Bounds, CanvasObject, CanvasRenderingContext, IVector, Vector, Viewport } from 'active-canvas';

const LINE_THICKNESS: number = 10;
const VERTEX_RADIUS: number = 7;
const SELECTED_VERTEX_RADIUS: number = 10;
const HIGHLIGHT_RADIUS: number = 16;
const HIT_RADIUS: number = 12;
const ORDER: number = 100;

export class OpenedContourObject extends CanvasObject {
    private bounds: Bounds;

    private hoveredVertex: Vector | null = null;

    constructor(
        private vertices: Vector[],
        private selectedVertex: Vector | null,
        private hexColor: string,
        private readonly onVertexClicked: (vertex: Vector) => void,
    ) {
        super();
        this.bounds = Bounds.ofPoints(vertices);
    }

    public setVertices(vertices: Vector[]): void {
        this.vertices = vertices;
        this.bounds = Bounds.ofPoints(vertices);
        this.requestRedraw();
    }

    public selectVertex(vertex: Vector | null): void {
        this.selectedVertex = vertex;
        this.requestRedraw();
    }

    public setColor(hexColor: string): void {
        this.hexColor = hexColor;
        this.requestRedraw();
    }

    public override isHit(position: IVector, viewport: Viewport): boolean {
        return this.findVertexAt(position, viewport) !== null;
    }

    public override onHover(position: IVector, viewport: Viewport): void {
        this.highlightVertex(this.findVertexAt(position, viewport));
    }

    public override onLeave(): void {
        this.highlightVertex(null);
    }

    public override onClick(position: IVector, viewport: Viewport): void {
        const vertex = this.findVertexAt(position, viewport);
        if (vertex) {
            this.onVertexClicked(vertex);
        }
    }

    private highlightVertex(vertex: Vector | null): void {
        if (vertex !== this.hoveredVertex) {
            this.hoveredVertex = vertex;
            this.requestRedraw();
        }
    }

    private findVertexAt(position: IVector, viewport: Viewport): Vector | null {
        let nearestVertex: Vector | null = null;
        let nearestDistance = HIT_RADIUS;

        for (const vertex of this.vertices) {
            const distance = Vector.distance(position, viewport.getViewportPosition(vertex));
            if (distance <= nearestDistance) {
                nearestVertex = vertex;
                nearestDistance = distance;
            }
        }

        return nearestVertex;
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    public drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.vertices.length >= 2) {
            ctx.lineWidth = LINE_THICKNESS;
            ctx.strokeStyle = this.hexColor;
            ctx.setLineDash([LINE_THICKNESS]);

            ctx.beginPath();
            ctx.globalAlpha = 0.25;
            let point: IVector = viewport.getViewportPosition(this.vertices.at(-1)!);
            ctx.moveTo(point.x, point.y);
            point = viewport.getViewportPosition(this.vertices[0]);
            ctx.lineTo(point.x, point.y);
            ctx.stroke();

            ctx.globalAlpha = 0.7;
            ctx.setLineDash([]);

            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            for (let i = 1; i < this.vertices.length; ++i) {
                point = viewport.getViewportPosition(this.vertices[i]);
                ctx.lineTo(point.x, point.y);
            }

            ctx.stroke();
        }

        this.vertices.forEach((vertex) => this.drawVertex(ctx, viewport, vertex));
    }

    private drawVertex(ctx: CanvasRenderingContext, viewport: Viewport, vertex: Vector): void {
        const position = viewport.getViewportPosition(vertex);
        const radius = vertex === this.selectedVertex ? SELECTED_VERTEX_RADIUS : VERTEX_RADIUS;

        if (vertex === this.hoveredVertex) {
            this.drawCircle(ctx, position, HIGHLIGHT_RADIUS, 0.35);
        }

        this.drawCircle(ctx, position, radius, 1);
    }

    private drawCircle(ctx: CanvasRenderingContext, { x, y }: IVector, radius: number, alpha: number): void {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, 2 * Math.PI);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.hexColor;
        ctx.fill();
    }

    public getOrder(): number {
        return ORDER;
    }
}
