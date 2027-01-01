import { Bounds, Vector } from 'active-canvas';
import { calculatePolygonCentroid } from './polygon-helper';
import { isPointInsidePolygon } from './presence-in-polygon-helper';

const PRECISION_RATIO = 0.01;

interface Cell {
    center: Vector;
    size: number;
    /** Distance from the center to the nearest edge, negative outside the polygon. */
    distanceToEdge: number;
}

/** Centroid of the polygon or, when it lies outside a concave one, the point inside that is the farthest from the edges. */
export function findPolygonInnerCenter(vertices: Vector[]): Vector {
    const centroid = calculatePolygonCentroid(vertices);

    return isPointInsidePolygon(vertices, centroid) ? centroid : findPoleOfInaccessibility(vertices);
}

function findPoleOfInaccessibility(vertices: Vector[]): Vector {
    const initialCell = createInitialCell(vertices);
    const precision = initialCell.size * PRECISION_RATIO;
    let best = initialCell;
    let cells = [initialCell];

    while (cells.length > 0) {
        const smallerCells = cells.flatMap((cell) => splitCell(cell, vertices));
        best = smallerCells.reduce(pickFartherFromEdge, best);
        cells = smallerCells.filter((cell) => getGreatestPossibleDistance(cell) > best.distanceToEdge + precision);
    }

    return best.center;
}

function createInitialCell(vertices: Vector[]): Cell {
    const { x, y, width, height } = Bounds.ofPoints(vertices).toRect();

    return createCell(new Vector(x + width / 2, y + height / 2), Math.max(width, height), vertices);
}

function createCell(center: Vector, size: number, vertices: Vector[]): Cell {
    return { center, size, distanceToEdge: getSignedDistanceToEdge(vertices, center) };
}

function splitCell({ center, size }: Cell, vertices: Vector[]): Cell[] {
    const offset = size / 4;
    const centers = [
        new Vector(center.x - offset, center.y - offset),
        new Vector(center.x + offset, center.y - offset),
        new Vector(center.x - offset, center.y + offset),
        new Vector(center.x + offset, center.y + offset),
    ];

    return centers.map((smallerCenter) => createCell(smallerCenter, size / 2, vertices));
}

function pickFartherFromEdge(best: Cell, cell: Cell): Cell {
    return cell.distanceToEdge > best.distanceToEdge ? cell : best;
}

function getGreatestPossibleDistance({ distanceToEdge, size }: Cell): number {
    const distanceToCorner = (size * Math.SQRT2) / 2;

    return distanceToEdge + distanceToCorner;
}

function getSignedDistanceToEdge(vertices: Vector[], point: Vector): number {
    const distances = vertices.map((vertex, index) => getDistanceToSegment(vertices.at(index - 1)!, vertex, point));
    const distance = Math.min(...distances);

    return isPointInsidePolygon(vertices, point) ? distance : -distance;
}

function getDistanceToSegment(start: Vector, end: Vector, point: Vector): number {
    const segment = Vector.sub(end, start);
    const sqrLength = Vector.sqrMagnitude(segment);
    if (sqrLength === 0) {
        return Vector.distance(start, point);
    }

    const toPoint = Vector.sub(point, start);
    const progress = (toPoint.x * segment.x + toPoint.y * segment.y) / sqrLength;
    const progressOnSegment = Math.min(Math.max(progress, 0), 1);
    const nearestPoint = Vector.add(start, Vector.multiply(segment, progressOnSegment));

    return Vector.distance(nearestPoint, point);
}
