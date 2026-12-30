import { describe, expect, it } from 'vitest';
import { Vector } from './vector';

describe('Vector', () => {
    it('adds vectors', () => {
        expect(Vector.add({ x: 1, y: 2 }, { x: 3, y: -5 })).toEqual(new Vector(4, -3));
    });

    it('subtracts the second vector from the first', () => {
        expect(Vector.sub({ x: 1, y: 2 }, { x: 3, y: -5 })).toEqual(new Vector(-2, 7));
    });

    it('multiplies a vector by a number', () => {
        expect(Vector.multiply({ x: 2, y: -4 }, 3)).toEqual(new Vector(6, -12));
    });

    it('calculates the squared magnitude', () => {
        expect(Vector.sqrMagnitude({ x: 3, y: -4 })).toBe(25);
    });

    it('calculates the distance between two points', () => {
        expect(Vector.distance({ x: 1, y: 1 }, { x: 4, y: 5 })).toBe(5);
    });

    it.each([
        { name: 'the same coordinates', b: { x: 1, y: 2 }, expected: true },
        { name: 'a different x', b: { x: 0, y: 2 }, expected: false },
        { name: 'a different y', b: { x: 1, y: 0 }, expected: false },
    ])('compares vectors: $expected for $name', ({ b, expected }) => {
        expect(Vector.areEqual({ x: 1, y: 2 }, b)).toBe(expected);
    });
});
