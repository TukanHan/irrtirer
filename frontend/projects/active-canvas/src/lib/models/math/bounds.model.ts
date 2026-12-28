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
}
