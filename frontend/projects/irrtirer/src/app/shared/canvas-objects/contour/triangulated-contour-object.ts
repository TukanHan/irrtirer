import { CanvasRenderingContext, Vector, Viewport } from 'active-canvas';
import { Line } from '../../../core/models/math/line.model';
import { Triangle } from '../../../core/models/math/triangle.model';
import { ClosedContourObject } from './closed-contour-object';

const MESH_THICKNESS_PX = 3;
const MESH_OPACITY = 0.3;

export class TriangulatedContourObject extends ClosedContourObject {
    private readonly innerLines: Line[];

    constructor(
        mesh: Triangle[],
        contour: Vector[],
        private readonly meshColor: string,
    ) {
        super(contour, meshColor);
        this.innerLines = findInnerLines(mesh);
    }

    public override drawContent(ctx: CanvasRenderingContext, viewport: Viewport): void {
        this.drawMesh(ctx, viewport);
        super.drawContent(ctx, viewport);
    }

    private drawMesh(ctx: CanvasRenderingContext, viewport: Viewport): void {
        ctx.strokeStyle = this.meshColor;
        ctx.lineWidth = MESH_THICKNESS_PX;
        ctx.globalAlpha = MESH_OPACITY;

        for (const { start, end } of this.innerLines) {
            ctx.beginPath();
            ctx.moveTo(viewport.getViewportXPosition(start.x), viewport.getViewportYPosition(start.y));
            ctx.lineTo(viewport.getViewportXPosition(end.x), viewport.getViewportYPosition(end.y));
            ctx.stroke();
        }

        ctx.globalAlpha = 1;
    }
}

function findInnerLines(triangles: Triangle[]): Line[] {
    const lines = new Map<number, { line: Line; count: number }>();

    for (const line of triangles.flatMap(getSides)) {
        const lineHash = line.hash();
        const sharedLine = lines.get(lineHash);

        if (sharedLine) {
            sharedLine.count++;
        } else {
            lines.set(lineHash, { line, count: 1 });
        }
    }

    return [...lines.values()].filter(({ count }) => count === 2).map(({ line }) => line);
}

function getSides(triangle: Triangle): Line[] {
    const [a, b, c] = triangle.getVertices();

    return [createSide(c, a), createSide(a, b), createSide(b, c)];
}

function createSide(from: Vector, to: Vector): Line {
    const isFromCloser = Vector.sqrMagnitude(from) < Vector.sqrMagnitude(to);

    return isFromCloser ? new Line(from, to) : new Line(to, from);
}
