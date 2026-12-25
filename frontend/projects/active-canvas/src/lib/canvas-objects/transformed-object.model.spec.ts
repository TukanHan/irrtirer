import { beforeEach, describe, expect, it } from 'vitest';
import { CanvasRenderingContext } from '../models/canvas/canvas-rendering-context';
import { Viewport } from '../models/canvas/viewport.model';
import { IVector } from '../models/math/vector.interface';
import { Vector } from '../models/math/vector.model';
import { UnitConverter } from '../utils/unit-converter';
import { TransformedObject } from './transformed-object.model';

const PIXELS_PER_UNIT = 10;
const LOCAL_POINT: IVector = { x: 2, y: 0 };

class TestObject extends TransformedObject {
    public drawnPoint?: IVector;

    public getOrder(): number {
        return 0;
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

    function createViewport(scaleFactor: number = 1): Viewport {
        const zoom = 1 / (UnitConverter.pxToCm(1) * PIXELS_PER_UNIT);
        return new Viewport(Vector.zero, zoom / scaleFactor, { width: 800 * scaleFactor, height: 600 * scaleFactor }, scaleFactor);
    }

    function expectDrawnAt(object: TestObject, expected: IVector): void {
        expect(object.drawnPoint!.x).toBeCloseTo(expected.x);
        expect(object.drawnPoint!.y).toBeCloseTo(expected.y);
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

        object.drawObject(ctx, createViewport(2));

        expectDrawnAt(object, { x: 900, y: 520 });
    });

    it('moves after its position changes, without changing the vector it was created with', () => {
        const object = new TestObject(Vector.zero);

        object.position.x += 5;
        object.drawObject(ctx, createViewport());

        expectDrawnAt(object, { x: 470, y: 300 });
        expect(Vector.zero).toEqual({ x: 0, y: 0 });
    });

    it('leaves the context without a transform for the next objects', () => {
        new TestObject({ x: 3, y: -4 }, 90, 3).drawObject(ctx, createViewport());

        const { a, b, c, d, e, f } = ctx.getTransform();
        expect([a, b, c, d, e, f]).toEqual([1, 0, 0, 1, 0, 0]);
    });
});
