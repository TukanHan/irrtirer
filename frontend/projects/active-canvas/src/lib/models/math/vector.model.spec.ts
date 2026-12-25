import { describe, expect, it } from 'vitest';
import { IVector } from './vector.interface';
import { Vector } from './vector.model';

describe('Vector', () => {
    const zero: IVector = { x: 0, y: 0 };

    describe('add', () => {
        it('adds the coordinates of both vectors', () => {
            expect(Vector.add({ x: 1, y: 2 }, { x: 3, y: -5 })).toEqual(new Vector(4, -3));
        });

        it('returns an equal vector when adding a zero vector', () => {
            expect(Vector.add({ x: 1, y: 2 }, zero)).toEqual(new Vector(1, 2));
        });
    });

    describe('sub', () => {
        it('subtracts the second vector from the first', () => {
            expect(Vector.sub({ x: 1, y: 2 }, { x: 3, y: -5 })).toEqual(new Vector(-2, 7));
        });

        it('returns a zero vector when subtracting equal vectors', () => {
            expect(Vector.sub({ x: 1, y: 2 }, { x: 1, y: 2 })).toEqual(new Vector(0, 0));
        });
    });

    describe('multiply', () => {
        it.each([
            { scalar: 3, expected: new Vector(6, -12) },
            { scalar: 0.5, expected: new Vector(1, -2) },
            { scalar: -1, expected: new Vector(-2, 4) },
        ])('scales both coordinates by $scalar', ({ scalar, expected }) => {
            expect(Vector.multiply({ x: 2, y: -4 }, scalar)).toEqual(expected);
        });

        it('returns a zero vector when multiplying by zero', () => {
            expect(Vector.multiply({ x: 2, y: 4 }, 0)).toEqual(new Vector(0, 0));
        });
    });

    describe('magnitude', () => {
        it.each([
            { vector: { x: 3, y: 4 }, expected: 5 },
            { vector: { x: -3, y: -4 }, expected: 5 },
            { vector: zero, expected: 0 },
        ])('of ($vector.x, $vector.y) is $expected', ({ vector, expected }) => {
            expect(Vector.magnitude(vector)).toBe(expected);
        });
    });

    describe('sqrMagnitude', () => {
        it.each([
            { vector: { x: 3, y: 4 }, expected: 25 },
            { vector: { x: -3, y: -4 }, expected: 25 },
            { vector: zero, expected: 0 },
        ])('of ($vector.x, $vector.y) is $expected', ({ vector, expected }) => {
            expect(Vector.sqrMagnitude(vector)).toBe(expected);
        });
    });

    describe('normalized', () => {
        it('returns a vector of length one in the same direction', () => {
            const result: Vector = Vector.normalized({ x: 3, y: -4 });

            expect(result.x).toBeCloseTo(0.6);
            expect(result.y).toBeCloseTo(-0.8);
        });

        it('returns a zero vector for a zero vector', () => {
            expect(Vector.normalized(zero)).toEqual(new Vector(0, 0));
        });
    });

    describe('distance', () => {
        it('is the length of the segment between two points', () => {
            expect(Vector.distance({ x: 1, y: 1 }, { x: 4, y: 5 })).toBe(5);
        });

        it('does not depend on the order of the points', () => {
            expect(Vector.distance({ x: 4, y: 5 }, { x: 1, y: 1 })).toBe(5);
        });

        it('is zero between equal points', () => {
            expect(Vector.distance({ x: 4, y: 5 }, { x: 4, y: 5 })).toBe(0);
        });
    });

    describe('dot', () => {
        it.each([
            { name: 'any two vectors', a: { x: 1, y: 2 }, b: { x: 3, y: 4 }, expected: 11 },
            { name: 'perpendicular vectors', a: { x: 1, y: 0 }, b: { x: 0, y: 1 }, expected: 0 },
            { name: 'opposite vectors', a: { x: 1, y: 2 }, b: { x: -1, y: -2 }, expected: -5 },
            { name: 'a zero vector', a: zero, b: { x: 3, y: 4 }, expected: 0 },
        ])('of $name is $expected', ({ a, b, expected }) => {
            expect(Vector.dot(a, b)).toBe(expected);
        });
    });

    describe('areEqual', () => {
        it.each([
            { name: 'the same coordinates', b: { x: 1, y: 2 }, expected: true },
            { name: 'a different x', b: { x: 0, y: 2 }, expected: false },
            { name: 'a different y', b: { x: 1, y: 0 }, expected: false },
        ])('is $expected for $name', ({ b, expected }) => {
            expect(Vector.areEqual({ x: 1, y: 2 }, b)).toBe(expected);
        });

        it('compares a Vector with a plain object by coordinates', () => {
            expect(Vector.areEqual(new Vector(1, 2), { x: 1, y: 2 })).toBe(true);
        });
    });

    describe('operations returning a vector', () => {
        it.each([
            { name: 'add', operation: (a: IVector, b: IVector) => Vector.add(a, b) },
            { name: 'sub', operation: (a: IVector, b: IVector) => Vector.sub(a, b) },
            { name: 'multiply', operation: (a: IVector) => Vector.multiply(a, 2) },
            { name: 'normalized', operation: (a: IVector) => Vector.normalized(a) },
        ])('$name returns a new Vector and leaves its inputs unchanged', ({ operation }) => {
            const a: IVector = { x: 3, y: 4 };
            const b: IVector = { x: 5, y: 6 };

            const result: Vector = operation(a, b);

            expect(result).toBeInstanceOf(Vector);
            expect(a).toEqual({ x: 3, y: 4 });
            expect(b).toEqual({ x: 5, y: 6 });
        });
    });
});
