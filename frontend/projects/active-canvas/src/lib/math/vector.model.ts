import { IVector } from './vector.interface';

export class Vector implements IVector {
    public readonly x: number = 0;
    public readonly y: number = 0;

    public static readonly zero: Vector = new Vector(0, 0);

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    public static add(a: IVector, b: IVector): Vector {
        return new Vector(a.x + b.x, a.y + b.y);
    }

    public static sub(a: IVector, b: IVector): Vector {
        return new Vector(a.x - b.x, a.y - b.y);
    }

    public static multiply(vector: IVector, scalar: number): Vector {
        return new Vector(vector.x * scalar, vector.y * scalar);
    }

    public static magnitude(vector: IVector): number {
        return Math.hypot(vector.x, vector.y);
    }

    public static sqrMagnitude(vector: IVector): number {
        return vector.x * vector.x + vector.y * vector.y;
    }

    public static normalized(vector: IVector): Vector {
        const magnitude: number = Vector.magnitude(vector);

        if (magnitude === 0) {
            return new Vector(0, 0);
        }

        return new Vector(vector.x / magnitude, vector.y / magnitude);
    }

    public static distance(a: IVector, b: IVector): number {
        return Math.hypot(b.x - a.x, b.y - a.y);
    }

    public static dot(a: IVector, b: IVector): number {
        return a.x * b.x + a.y * b.y;
    }

    public static areEqual(a: IVector, b: IVector): boolean {
        return a.x === b.x && a.y === b.y;
    }
}
