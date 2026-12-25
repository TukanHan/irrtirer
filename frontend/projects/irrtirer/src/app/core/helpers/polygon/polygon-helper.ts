import { Rect } from '../../models/math/rect.interface';
import { Vector } from '../../models/math/vector.model';

export class PolygonHelper {
    public static calculateConvexityFactor(vertices: Vector[]): number {
        const area: number = this.calculatePolygonArea(vertices);
        const circumference: number = this.calculatePolygonCircumference(vertices);

        return Math.sqrt(area) / circumference;
    }

    /**
     * Shoelace formula
     */
    public static calculatePolygonArea(vertices: Vector[]): number {
        if (vertices.length < 3) {
            throw new Error('polygon should have at least 3 vertices');
        }

        let up: number = vertices.at(-1)!.x * vertices[0].y;
        let down: number = vertices.at(-1)!.y * vertices[0].x;

        for (let i = 0, n = vertices.length - 1; i < n; ++i) {
            up += vertices[i].x * vertices[i + 1].y;
            down += vertices[i].y * vertices[i + 1].x;
        }

        return (up - down) / 2;
    }

    public static calculatePolygonCircumference(vertices: Vector[]): number {
        let circumference: number = Vector.distance(vertices[0], vertices.at(-1)!);

        for (let i = 1; i < vertices.length; ++i) {
            circumference += Vector.distance(vertices[i], vertices[i - 1]);
        }

        return circumference;
    }

    public static calculatePolygonCentroid(vertices: Vector[]): Vector {
        let x = 0,
            y = 0;
        let area = 0;
        let b: Vector = vertices.at(-1)!;

        for (const vector of vertices) {
            const tempArea = vector.y * b.x - vector.x * b.y;
            area += tempArea;
            x += (vector.x + b.x) * tempArea;
            y += (vector.y + b.y) * tempArea;

            b = vector;
        }

        area *= 3;

        return area == 0 ? Vector.zero : new Vector(x / area, y / area);
    }

    public static calculateBounds(vertices: Vector[]): Rect {
        const xs = vertices.map((vertex) => vertex.x);
        const ys = vertices.map((vertex) => vertex.y);
        const x = Math.min(...xs);
        const y = Math.min(...ys);

        return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
    }

    public static calculateOuterRadius(vertices: Vector[]): number {
        let maxDistance = 0;
        for (const vertex of vertices) {
            const distance = Vector.distance(Vector.zero, vertex);
            if (distance > maxDistance) {
                maxDistance = distance;
            }
        }

        return maxDistance;
    }
}
