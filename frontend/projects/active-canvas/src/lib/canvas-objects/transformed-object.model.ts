import { CanvasRenderingContext } from '../models/canvas/canvas-rendering-context';
import { Viewport } from '../models/canvas/viewport.model';
import { IVector } from '../models/math/vector.interface';
import { CanvasObject } from './canvas-object.model';

const DEGREES_TO_RADIANS = Math.PI / 180;

/** Object drawn in its own local coordinates and placed in the world by its position, rotation and scale. */
export abstract class TransformedObject extends CanvasObject {
    /** World position of the local origin. Belongs to this object only; change its coordinates to move the object. */
    public readonly position: IVector;

    constructor(
        position: IVector,
        /** Clockwise rotation in degrees. */
        public rotation: number = 0,
        public scale: number = 1,
    ) {
        super();
        this.position = { x: position.x, y: position.y };
    }

    /** Draws the object in local coordinates, in world units. */
    protected abstract drawShape(ctx: CanvasRenderingContext, viewport: Viewport): void;

    public drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        this.applyTransform(ctx, viewport);
        this.drawShape(ctx, viewport);
        ctx.resetTransform();
    }

    private applyTransform(ctx: CanvasRenderingContext, viewport: Viewport): void {
        const pixelsPerUnit = viewport.pxSize.width / viewport.cmSize.width;
        const radians = this.rotation * DEGREES_TO_RADIANS;
        const cos = Math.cos(radians) * this.scale * pixelsPerUnit;
        const sin = Math.sin(radians) * this.scale * pixelsPerUnit;
        const x = viewport.getViewportXPosition(this.position.x);
        const y = viewport.getViewportYPosition(this.position.y);

        ctx.setTransform(cos, sin, -sin, cos, x, y);
    }
}
