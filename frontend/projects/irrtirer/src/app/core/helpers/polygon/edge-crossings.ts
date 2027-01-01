import { Vector } from 'active-canvas';
import { Line } from '../../models/math/line.model';
import { areLinesIntersecting, isPointOnLine } from './presence-in-polygon-helper';

/** Place where two edges cross or touch. An edge has the index of the vertex it starts from. */
export interface EdgeCrossing {
    edges: [number, number];
    point: Vector;
}

/** Crossings of the polygon edges, apart from the vertices shared by neighboring edges. */
export function getEdgeCrossings(vertices: Vector[]): EdgeCrossing[] {
    const edges = vertices.map((vertex, index) => new Line(vertex, vertices[(index + 1) % vertices.length]));
    const crossings: EdgeCrossing[] = [];

    for (let i = 0; i < edges.length; ++i) {
        for (let j = i + 2; j < edges.length; ++j) {
            const areNeighbors = i === 0 && j === edges.length - 1;

            if (!areNeighbors && areLinesIntersecting(edges[i], edges[j])) {
                crossings.push({ edges: [i, j], point: getCommonPoint(edges[i], edges[j]) });
            }
        }
    }

    return crossings;
}

function getCommonPoint(lineA: Line, lineB: Line): Vector {
    const directionA = Vector.sub(lineA.end, lineA.start);
    const directionB = Vector.sub(lineB.end, lineB.start);
    const determinant = getDeterminant(directionA, directionB);

    if (determinant === 0) {
        return [lineB.start, lineB.end].find((point) => isPointOnLine(lineA, point)) ?? lineA.start;
    }

    const progressOnA = getDeterminant(Vector.sub(lineB.start, lineA.start), directionB) / determinant;

    return Vector.add(lineA.start, Vector.multiply(directionA, progressOnA));
}

function getDeterminant(a: Vector, b: Vector): number {
    return a.x * b.y - a.y * b.x;
}
