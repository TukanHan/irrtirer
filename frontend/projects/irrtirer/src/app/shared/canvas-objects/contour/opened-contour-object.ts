import { Bounds, CanvasObject, CanvasRenderingContext, Vector, Viewport } from 'active-canvas';
import { getEdgeCrossings } from '../../../core/helpers/polygon/edge-crossings';
import { FILL_OPACITY } from './contour-look';

const LINE_THICKNESS_PX = 4;
const GLOW_SIZE_PX = 14;
const OPEN_EDGE_DASH_PX = [8, 6];
const CROSSING_RADIUS_PX = 20;

interface Edge {
    start: Vector;
    end: Vector;
    isOpen: boolean;
}

interface Crossing {
    edges: Edge[];
    point: Vector;
}

export class OpenedContourObject extends CanvasObject {
    private bounds: Bounds;

    private pointToInsert: Vector | null = null;

    private insertionIndex: number = 0;

    private edges: Edge[] = [];

    private crossings: Crossing[] = [];

    constructor(
        private vertices: Vector[],
        private hexColor: string,
    ) {
        super();
        this.bounds = Bounds.ofPoints(vertices);
        this.updateEdges();
    }

    public setVertices(vertices: Vector[]): void {
        this.vertices = vertices;
        this.updateBounds();
        this.updateEdges();
        this.requestRedraw();
    }

    /** The open edge leads through this point, showing the contour after its insertion. */
    public setPointToInsert(pointToInsert: Vector | null): void {
        this.pointToInsert = pointToInsert;
        this.updateBounds();
        this.updateEdges();
        this.requestRedraw();
    }

    private updateBounds(): void {
        const points = this.pointToInsert ? [...this.vertices, this.pointToInsert] : this.vertices;
        this.bounds = Bounds.ofPoints(points);
    }

    /** The edge that a vertex inserted at the given index would split is dashed. Both 0 and the number of vertices mean the closing edge. */
    public setInsertionIndex(insertionIndex: number): void {
        this.insertionIndex = insertionIndex;
        this.updateEdges();
        this.requestRedraw();
    }

    public setColor(hexColor: string): void {
        this.hexColor = hexColor;
        this.requestRedraw();
    }

    private updateEdges(): void {
        const contour = this.pointToInsert ? this.vertices.toSpliced(this.insertionIndex, 0, this.pointToInsert) : this.vertices;
        const splitEdgeIndex = (this.insertionIndex || this.vertices.length) - 1;

        this.edges = contour.map((start, index) => {
            const end = contour[(index + 1) % contour.length];
            const isOpen = this.pointToInsert ? start === this.pointToInsert || end === this.pointToInsert : index === splitEdgeIndex;

            return { start, end, isOpen };
        });
        this.crossings = getEdgeCrossings(contour).map(({ edges, point }) => ({ edges: edges.map((index) => this.edges[index]), point }));
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    public drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        if (this.vertices.length === 0) {
            return;
        }

        ctx.lineWidth = LINE_THICKNESS_PX;

        if (this.isValidArea()) {
            this.drawFill(ctx, viewport);
        }

        this.drawEdges(ctx, viewport);
        this.crossings.forEach((crossing) => this.drawCrossing(ctx, viewport, crossing));
    }

    private isValidArea(): boolean {
        return this.edges.length >= 3 && this.crossings.length === 0;
    }

    private drawFill(ctx: CanvasRenderingContext, viewport: Viewport): void {
        ctx.beginPath();
        this.edges.forEach(({ start }) => OpenedContourObject.lineTo(ctx, viewport, start));

        ctx.globalAlpha = FILL_OPACITY;
        ctx.fillStyle = this.hexColor;
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    private drawEdges(ctx: CanvasRenderingContext, viewport: Viewport): void {
        const openEdges = this.edges.filter(({ isOpen }) => isOpen);
        const solidEdges = this.edges.filter(({ isOpen }) => !isOpen);

        ctx.strokeStyle = this.createGradient(ctx, viewport);

        ctx.setLineDash(OPEN_EDGE_DASH_PX);
        this.strokeEdges(ctx, viewport, openEdges);

        ctx.setLineDash([]);
        OpenedContourObject.setGlow(ctx);
        this.strokeEdges(ctx, viewport, solidEdges);
        OpenedContourObject.removeGlow(ctx);
    }

    /** Covers the crossing edges with the same lines in another color, only within a circle around the crossing. */
    private drawCrossing(ctx: CanvasRenderingContext, viewport: Viewport, { edges, point }: Crossing): void {
        const { x, y } = viewport.getViewportPosition(point);

        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, CROSSING_RADIUS_PX, 0, 2 * Math.PI);
        ctx.clip();

        ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue('--color-canvas-contour-crossing');

        for (const edge of edges) {
            ctx.setLineDash(edge.isOpen ? OPEN_EDGE_DASH_PX : []);
            this.strokeEdges(ctx, viewport, [edge]);
        }

        ctx.restore();
    }

    private createGradient(ctx: CanvasRenderingContext, viewport: Viewport): CanvasGradient {
        const { x, y, width, height } = viewport.getViewportRect(this.bounds.toRect());
        const styles = getComputedStyle(document.body);

        const gradient = ctx.createLinearGradient(x, y, x + width, y + height);
        gradient.addColorStop(0, styles.getPropertyValue('--color-canvas-contour-start'));
        gradient.addColorStop(0.5, styles.getPropertyValue('--color-canvas-contour'));
        gradient.addColorStop(1, styles.getPropertyValue('--color-canvas-contour-end'));

        return gradient;
    }

    private strokeEdges(ctx: CanvasRenderingContext, viewport: Viewport, edges: Edge[]): void {
        if (edges.length === 0) {
            return;
        }

        ctx.beginPath();
        for (const { start, end } of edges) {
            const isLeavingPointToInsert = start === this.pointToInsert;
            OpenedContourObject.moveTo(ctx, viewport, isLeavingPointToInsert ? end : start);
            OpenedContourObject.lineTo(ctx, viewport, isLeavingPointToInsert ? start : end);
        }
        ctx.stroke();
    }

    /** Shadows ignore the scale of the context, so the size of the glow has to include it. */
    private static setGlow(ctx: CanvasRenderingContext): void {
        ctx.shadowColor = getComputedStyle(document.body).getPropertyValue('--color-canvas-contour-glow');
        ctx.shadowBlur = GLOW_SIZE_PX * ctx.getTransform().a;
    }

    private static removeGlow(ctx: CanvasRenderingContext): void {
        ctx.shadowColor = 'transparent';
    }

    private static moveTo(ctx: CanvasRenderingContext, viewport: Viewport, { x, y }: Vector): void {
        ctx.moveTo(viewport.getViewportXPosition(x), viewport.getViewportYPosition(y));
    }

    private static lineTo(ctx: CanvasRenderingContext, viewport: Viewport, { x, y }: Vector): void {
        ctx.lineTo(viewport.getViewportXPosition(x), viewport.getViewportYPosition(y));
    }
}
