import { describe, expect, it } from 'vitest';
import { Vector } from 'active-canvas';
import { findPolygonInnerCenter } from './polygon-center';
import { isPointInsidePolygon } from './presence-in-polygon-helper';

describe('findPolygonInnerCenter', () => {
    it('finds the centroid of a polygon containing it', () => {
        const triangle = [new Vector(0, 0), new Vector(9, 0), new Vector(0, 6)];

        const center = findPolygonInnerCenter(triangle);

        expect(center.x).toBeCloseTo(3);
        expect(center.y).toBeCloseTo(2);
    });

    it('finds the middle of the widest place of a concave polygon with the centroid outside', () => {
        const uShapeWithWideRightArm = [
            new Vector(0, 0),
            new Vector(2, 0),
            new Vector(2, 8),
            new Vector(8, 8),
            new Vector(8, 0),
            new Vector(12, 0),
            new Vector(12, 10),
            new Vector(0, 10),
        ];

        const center = findPolygonInnerCenter(uShapeWithWideRightArm);

        expect(isPointInsidePolygon(uShapeWithWideRightArm, center)).toBe(true);
        expect(center.x).toBeCloseTo(10, 0);
    });

    it('returns the place of a polygon without any area', () => {
        const point = new Vector(2, 3);

        expect(findPolygonInnerCenter([point, point, point])).toEqual(point);
    });
});
