import { Rect } from './rect';
import { Vector } from './vector';

/** Rectangle with sides parallel to the axes. */
export class Bounds {
    public static readonly unlimited: Readonly<Bounds> = new Bounds(-Infinity, -Infinity, Infinity, Infinity);

    constructor(
        public minX: number,
        public minY: number,
        public maxX: number,
        public maxY: number,
    ) {}

    /** The smallest bounds containing all the points. */
    public static ofPoints(points: Vector[]): Bounds {
        const xs = points.map(({ x }) => x);
        const ys = points.map(({ y }) => y);

        return new Bounds(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
    }

    /** The smallest bounds containing all the areas. */
    public static ofAreas(areas: Readonly<Bounds>[]): Bounds {
        const bounds = new Bounds(Infinity, Infinity, -Infinity, -Infinity);

        for (const { minX, minY, maxX, maxY } of areas) {
            bounds.minX = Math.min(bounds.minX, minX);
            bounds.minY = Math.min(bounds.minY, minY);
            bounds.maxX = Math.max(bounds.maxX, maxX);
            bounds.maxY = Math.max(bounds.maxY, maxY);
        }

        return bounds;
    }

    /** Bounds with the same center and sides multiplied by the ratio. */
    public scaledBy(ratio: number): Bounds {
        const horizontalChange = ((this.maxX - this.minX) * (ratio - 1)) / 2;
        const verticalChange = ((this.maxY - this.minY) * (ratio - 1)) / 2;

        return new Bounds(this.minX - horizontalChange, this.minY - verticalChange, this.maxX + horizontalChange, this.maxY + verticalChange);
    }

    public toRect(): Rect {
        return { x: this.minX, y: this.minY, width: this.maxX - this.minX, height: this.maxY - this.minY };
    }
}
