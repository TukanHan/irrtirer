import { beforeEach, describe, expect, it } from 'vitest';
import { Bounds } from '../../geometry/bounds';
import { Vector } from '../../geometry/vector';
import { pxToCm } from '../../viewport/unit-converter';
import { Viewport } from '../../viewport/viewport';
import { CanvasRenderingContext } from './canvas-rendering-context';
import { TransformedObject } from './transformed-object';

const PIXELS_PER_UNIT = 10;
const LOCAL_POINT: Vector = { x: 2, y: 0 };

class TestObject extends TransformedObject {
    protected readonly localBounds = new Bounds(1, 0, 3, 1);

    public drawnPoint?: Vector;

    public toLocal(worldPosition: Vector): Vector {
        return this.getLocalPosition(worldPosition);
    }

    public toWorld(localPosition: Vector): Vector {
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
        const zoom = pxToCm(1) * PIXELS_PER_UNIT;
        return new Viewport(Vector.zero, zoom, { width: 800, height: 600 });
    }

    function expectDrawnAt(object: TestObject, expected: Vector): void {
        expect(object.drawnPoint!.x).toBeCloseTo(expected.x);
        expect(object.drawnPoint!.y).toBeCloseTo(expected.y);
    }

    function expectBounds(actual: Bounds, expected: Bounds): void {
        expect(actual.minX).toBeCloseTo(expected.minX);
        expect(actual.minY).toBeCloseTo(expected.minY);
        expect(actual.maxX).toBeCloseTo(expected.maxX);
        expect(actual.maxY).toBeCloseTo(expected.maxY);
    }

    it('draws the shape with its position, rotation and scale applied', () => {
        const object = new TestObject({ x: 3, y: -4 }, 90, 3);

        object.drawContent(ctx, createViewport());

        expectDrawnAt(object, { x: 430, y: 320 });
    });

    it('draws the shape in the same place of an enlarged image', () => {
        const object = new TestObject({ x: 3, y: -4 });
        ctx.scale(2, 2);

        object.drawContent(ctx, createViewport());

        expectDrawnAt(object, { x: 900, y: 520 });
    });

    it('has world bounds containing the whole rotated shape', () => {
        const object = new TestObject({ x: 10, y: 20 }, 45);

        expectBounds(object.getBounds(), new Bounds(10, 20.707, 12.121, 22.828));
    });

    it.each([
        { description: 'long enough', scale: 5, expected: false },
        { description: 'too short', scale: 3, expected: true },
    ])('with the shorter side $description on the screen, is too small for details: $expected', ({ scale, expected }) => {
        const object = new TestObject(Vector.zero, 0, scale);

        expect(object.isTooSmallForDetails(createViewport())).toBe(expected);
    });

    it('converts positions between the world and the object', () => {
        const object = new TestObject({ x: 10, y: 20 }, 90, 3);
        const worldPosition: Vector = { x: 10, y: 26 };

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

        object.position = new Vector(10, 20);
        object.rotation = 90;
        object.scale = 2;

        expectBounds(object.getBounds(), new Bounds(8, 22, 10, 26));
    });
});
