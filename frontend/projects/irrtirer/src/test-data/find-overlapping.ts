import { Rect } from '../app/core/models/math/rect.interface';

const PRECISION = 1e-9;

export function findOverlapping(rects: Rect[]): Rect[] {
    return rects.filter((rect, index) => rects.slice(index + 1).some((other) => areOverlapping(rect, other)));
}

function areOverlapping(a: Rect, b: Rect): boolean {
    const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
    const overlapY = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
    return overlapX > PRECISION && overlapY > PRECISION;
}
