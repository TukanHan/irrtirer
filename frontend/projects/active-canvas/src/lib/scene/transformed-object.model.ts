import { Bounds } from '../math/bounds.model';
import { IVector } from '../math/vector.interface';
import { Vector } from '../math/vector.model';
import { Viewport } from '../view/viewport.model';
import { CanvasObject } from './canvas-object.model';
import { CanvasRenderingContext } from './canvas-rendering-context';

const DEGREES_TO_RADIANS = Math.PI / 180;
const MIN_REACTING_SIZE_PX = 50;

/** Object drawn in its own local coordinates and placed in the world by its position, rotation and scale. */
export abstract class TransformedObject extends CanvasObject {
    /** World position of the local origin. Belongs to this object only; change its coordinates to move the object. */
    public readonly position: IVector;

    /** Area containing everything the object draws, in local coordinates. */
    protected abstract readonly localBounds: Readonly<Bounds>;

    private readonly worldBounds: Bounds = new Bounds(0, 0, 0, 0);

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

    /** World area of the object in its current position, rotation and scale. The same instance is updated on every call. */
    public override getBounds(): Readonly<Bounds> {
        const { minX, minY, maxX, maxY } = this.localBounds;
        const radians = this.rotation * DEGREES_TO_RADIANS;
        const cos = Math.cos(radians) * this.scale;
        const sin = Math.sin(radians) * this.scale;

        const localCenterX = (minX + maxX) / 2;
        const localCenterY = (minY + maxY) / 2;
        const centerX = this.position.x + cos * localCenterX - sin * localCenterY;
        const centerY = this.position.y + sin * localCenterX + cos * localCenterY;

        const localHalfWidth = (maxX - minX) / 2;
        const localHalfHeight = (maxY - minY) / 2;
        const halfWidth = Math.abs(cos) * localHalfWidth + Math.abs(sin) * localHalfHeight;
        const halfHeight = Math.abs(sin) * localHalfWidth + Math.abs(cos) * localHalfHeight;

        this.worldBounds.minX = centerX - halfWidth;
        this.worldBounds.minY = centerY - halfHeight;
        this.worldBounds.maxX = centerX + halfWidth;
        this.worldBounds.maxY = centerY + halfHeight;

        return this.worldBounds;
    }

    /** Compares the shorter side of the object. */
    public override isTooSmallToReact(viewport: Viewport): boolean {
        const { minX, minY, maxX, maxY } = this.getBounds();
        const shorterSide = Math.min(maxX - minX, maxY - minY);

        return viewport.getViewportLength(shorterSide) < MIN_REACTING_SIZE_PX;
    }

    /** Converts a position in the local coordinates of the object to a world position. */
    protected getWorldPosition(localPosition: IVector): IVector {
        const radians = this.rotation * DEGREES_TO_RADIANS;
        const cos = Math.cos(radians) * this.scale;
        const sin = Math.sin(radians) * this.scale;

        return new Vector(
            this.position.x + cos * localPosition.x - sin * localPosition.y,
            this.position.y + sin * localPosition.x + cos * localPosition.y,
        );
    }

    /** Converts a world position to the local coordinates of the object. */
    protected getLocalPosition(worldPosition: IVector): IVector {
        const { x, y } = Vector.sub(worldPosition, this.position);
        const radians = this.rotation * DEGREES_TO_RADIANS;
        const cos = Math.cos(radians) / this.scale;
        const sin = Math.sin(radians) / this.scale;

        return new Vector(cos * x + sin * y, cos * y - sin * x);
    }

    public drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void {
        this.applyTransform(ctx, viewport);
        this.drawShape(ctx, viewport);
    }

    private applyTransform(ctx: CanvasRenderingContext, viewport: Viewport): void {
        const localUnitLength = viewport.getViewportLength(this.scale);
        const radians = this.rotation * DEGREES_TO_RADIANS;
        const cos = Math.cos(radians) * localUnitLength;
        const sin = Math.sin(radians) * localUnitLength;
        const x = viewport.getViewportXPosition(this.position.x);
        const y = viewport.getViewportYPosition(this.position.y);

        ctx.transform(cos, sin, -sin, cos, x, y);
    }
}
