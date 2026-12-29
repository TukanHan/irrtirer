import { beforeEach, describe, expect, it } from 'vitest';
import { Bounds } from '../math/bounds.model';
import { IVector } from '../math/vector.interface';
import { Vector } from '../math/vector.model';
import { UnitConverter } from '../view/unit-converter';
import { Viewport } from '../view/viewport.model';
import { CanvasRenderingContext } from './canvas-rendering-context';
import { TransformedObject } from './transformed-object.model';

const PIXELS_PER_UNIT = 10;
const LOCAL_POINT: IVector = { x: 2, y: 0 };

class TestObject extends TransformedObject {
    protected readonly localBounds = new Bounds(1, 0, 3, 1);

    public drawnPoint?: IVector;

    public getOrder(): number {
        return 0;
    }

    public toLocal(worldPosition: IVector): IVector {
        return this.getLocalPosition(worldPosition);
    }

    public toWorld(localPosition: IVector): IVector {
        return this.getWorldPosition(localPosition);
    }

    protected drawShape(ctx: CanvasRenderingContext): void {
        const { a, b, c, d, e, f } = ctx.getTransform();

        this.drawnPoint = {
            x: a * LOCAL_POINT.x + c * LOCAL_POINT.y + e,
            y: b * LOCAL_POINT.x + d * LOCAL_POINT.y + f,
        };
    }
}

describe('TransformedObject', () => {
    let ctx: CanvasRenderingContext2D;

    beforeEach(() => {
        ctx = document.createElement('canvas').getContext('2d')!;
    });

    function createViewport(): Viewport {
        const zoom = UnitConverter.pxToCm(1) * PIXELS_PER_UNIT;
        return new Viewport(Vector.zero, zoom, { width: 800, height: 600 });
    }

    function expectDrawnAt(object: TestObject, expected: IVector): void {
        expect(object.drawnPoint!.x).toBeCloseTo(expected.x);
        expect(object.drawnPoint!.y).toBeCloseTo(expected.y);
    }

    function expectBounds(actual: Bounds, expected: Bounds): void {
        expect(actual.minX).toBeCloseTo(expected.minX);
        expect(actual.minY).toBeCloseTo(expected.minY);
        expect(actual.maxX).toBeCloseTo(expected.maxX);
        expect(actual.maxY).toBeCloseTo(expected.maxY);
    }

    it.each([
        { description: 'position', position: { x: 3, y: -4 }, rotation: 0, scale: 1, expected: { x: 450, y: 260 } },
        { description: 'clockwise rotation', position: { x: 0, y: 0 }, rotation: 90, scale: 1, expected: { x: 400, y: 320 } },
        { description: 'scale', position: { x: 0, y: 0 }, rotation: 0, scale: 3, expected: { x: 460, y: 300 } },
        { description: 'all at once', position: { x: 3, y: -4 }, rotation: 90, scale: 3, expected: { x: 430, y: 320 } },
    ])('draws the shape with $description applied', ({ position, rotation, scale, expected }) => {
        const object = new TestObject(position, rotation, scale);

        object.drawObject(ctx, createViewport());

        expectDrawnAt(object, expected);
    });

    it('draws the shape in the same place of an enlarged image', () => {
        const object = new TestObject({ x: 3, y: -4 });
        ctx.scale(2, 2);

        object.drawObject(ctx, createViewport());

        expectDrawnAt(object, { x: 900, y: 520 });
    });

    it.each([
        { description: 'position', rotation: 0, scale: 1, expected: new Bounds(11, 20, 13, 21) },
        { description: 'right angle', rotation: 90, scale: 1, expected: new Bounds(9, 21, 10, 23) },
        { description: 'any angle', rotation: 45, scale: 1, expected: new Bounds(10, 20.707, 12.121, 22.828) },
        { description: 'scale', rotation: 0, scale: 2, expected: new Bounds(12, 20, 16, 22) },
        { description: 'mirroring scale', rotation: 0, scale: -1, expected: new Bounds(7, 19, 9, 20) },
    ])('has world bounds with $description applied', ({ rotation, scale, expected }) => {
        const object = new TestObject({ x: 10, y: 20 }, rotation, scale);

        expectBounds(object.getBounds(), expected);
    });

    it.each([
        { description: 'long enough', scale: 5, expected: false },
        { description: 'too short', scale: 4, expected: true },
    ])('with the shorter side $description on the screen, is too small to react: $expected', ({ scale, expected }) => {
        const object = new TestObject(Vector.zero, 0, scale);

        expect(object.isTooSmallToReact(createViewport())).toBe(expected);
    });

    it.each([
        { description: 'position', rotation: 0, scale: 1, worldPosition: { x: 12, y: 20 } },
        { description: 'rotation', rotation: 90, scale: 1, worldPosition: { x: 10, y: 22 } },
        { description: 'scale', rotation: 0, scale: 3, worldPosition: { x: 16, y: 20 } },
        { description: 'all at once', rotation: 90, scale: 3, worldPosition: { x: 10, y: 26 } },
    ])('converts positions between the world and the object with $description applied', ({ rotation, scale, worldPosition }) => {
        const object = new TestObject({ x: 10, y: 20 }, rotation, scale);

        const localPosition = object.toLocal(worldPosition);
        const returnedPosition = object.toWorld(LOCAL_POINT);

        expect(localPosition.x).toBeCloseTo(LOCAL_POINT.x);
        expect(localPosition.y).toBeCloseTo(LOCAL_POINT.y);
        expect(returnedPosition.x).toBeCloseTo(worldPosition.x);
        expect(returnedPosition.y).toBeCloseTo(worldPosition.y);
    });

    it('has bounds that follow later changes of the object', () => {
        const object = new TestObject(Vector.zero);
        object.getBounds();

        object.position.x = 10;
        object.position.y = 20;
        object.rotation = 90;
        object.scale = 2;

        expectBounds(object.getBounds(), new Bounds(8, 22, 10, 26));
    });

    it('moves after its position changes, without changing the vector it was created with', () => {
        const object = new TestObject(Vector.zero);

        object.position.x += 5;
        object.drawObject(ctx, createViewport());

        expectDrawnAt(object, { x: 470, y: 300 });
        expect(Vector.zero).toEqual({ x: 0, y: 0 });
    });
});
