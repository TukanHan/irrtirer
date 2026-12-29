import { Rect } from './rect.interface';
import { IVector } from './vector.interface';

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
    public static ofPoints(points: IVector[]): Bounds {
        const xs = points.map(({ x }) => x);
        const ys = points.map(({ y }) => y);

        return new Bounds(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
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
