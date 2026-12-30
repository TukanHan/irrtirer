export class Vector {
    public readonly x: number = 0;
    public readonly y: number = 0;

    public static readonly zero: Vector = new Vector(0, 0);

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    public static add(a: Vector, b: Vector): Vector {
        return new Vector(a.x + b.x, a.y + b.y);
    }

    public static sub(a: Vector, b: Vector): Vector {
        return new Vector(a.x - b.x, a.y - b.y);
    }

    public static multiply(vector: Vector, scalar: number): Vector {
        return new Vector(vector.x * scalar, vector.y * scalar);
    }

    public static magnitude(vector: Vector): number {
        return Math.hypot(vector.x, vector.y);
    }

    public static sqrMagnitude(vector: Vector): number {
        return vector.x * vector.x + vector.y * vector.y;
    }

    public static normalized(vector: Vector): Vector {
        const magnitude: number = Vector.magnitude(vector);

        if (magnitude === 0) {
            return new Vector(0, 0);
        }

        return new Vector(vector.x / magnitude, vector.y / magnitude);
    }

    public static distance(a: Vector, b: Vector): number {
        return Math.hypot(b.x - a.x, b.y - a.y);
    }

    public static dot(a: Vector, b: Vector): number {
        return a.x * b.x + a.y * b.y;
    }

    public static areEqual(a: Vector, b: Vector): boolean {
        return a.x === b.x && a.y === b.y;
    }
}
