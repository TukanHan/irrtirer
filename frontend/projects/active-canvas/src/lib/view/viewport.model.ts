import { Bounds } from '../math/bounds.model';
import { Rect } from '../math/rect.interface';
import { Size } from '../math/size.interface';
import { IVector } from '../math/vector.interface';
import { Vector } from '../math/vector.model';
import { UnitConverter } from './unit-converter';

export class Viewport {
    /** Size of the visible world area in cm */
    public readonly cmSize: Size;

    /** World position of the top left corner of the canvas, in cm */
    public readonly startWorldPos: IVector;

    /** World position of the bottom right corner of the canvas, in cm */
    public readonly endWorldPos: IVector;

    constructor(
        /** World position of the canvas center, in cm */
        public readonly position: IVector,
        /** Magnification of the world: 1 is the natural size, a greater value means closer */
        public readonly zoom: number,
        /** Size of canvas in CSS px */
        public readonly pxSize: Size,
    ) {
        this.cmSize = this.calculateCmSize();
        this.startWorldPos = this.calculateStartWorldPos();
        this.endWorldPos = this.calculateEndWorldPos();
    }

    private calculateCmSize(): Size {
        return {
            width: UnitConverter.pxToCm(this.pxSize.width) / this.zoom,
            height: UnitConverter.pxToCm(this.pxSize.height) / this.zoom,
        };
    }

    private calculateStartWorldPos(): IVector {
        return new Vector(this.position.x - this.cmSize.width / 2, this.position.y - this.cmSize.height / 2);
    }

    private calculateEndWorldPos(): IVector {
        return new Vector(this.position.x + this.cmSize.width / 2, this.position.y + this.cmSize.height / 2);
    }

    /** Whether any part of the given world area is in view enlarged on each side by the margin in CSS px. Touching the edge counts. */
    public isInView({ minX, minY, maxX, maxY }: Readonly<Bounds>, pxMargin: number = 0): boolean {
        const margin = UnitConverter.pxToCm(pxMargin) / this.zoom;
        const isInHorizontalRange = maxX >= this.startWorldPos.x - margin && minX <= this.endWorldPos.x + margin;
        const isInVerticalRange = maxY >= this.startWorldPos.y - margin && minY <= this.endWorldPos.y + margin;

        return isInHorizontalRange && isInVerticalRange;
    }

    /** Viewport of the given zoom that keeps the world point under the given canvas point (in CSS px) in place. */
    public zoomedAt(viewportPos: IVector, zoom: number): Viewport {
        const worldPos = this.getWorldPosition(viewportPos);
        const distanceRatio = this.zoom / zoom;
        const distanceToCenter = Vector.multiply(Vector.sub(worldPos, this.position), distanceRatio);

        return new Viewport(Vector.sub(worldPos, distanceToCenter), zoom, this.pxSize);
    }

    /**
     * Viewport moved towards the given position and zoom by a part of the way: 0 is this viewport, 1 is the target.
     * The whole way looks like zooming around a single fixed point.
     */
    public movedTowards(position: IVector, zoom: number, progress: number): Viewport {
        const zoomDistance = Math.log(zoom / this.zoom);
        const positionProgress = zoomDistance === 0 ? progress : Math.expm1(-zoomDistance * progress) / Math.expm1(-zoomDistance);
        const movement = Vector.multiply(Vector.sub(position, this.position), positionProgress);

        return new Viewport(Vector.add(this.position, movement), this.zoom * Math.exp(zoomDistance * progress), this.pxSize);
    }

    /** The greatest zoom at which an area of the given size in world units fits in the canvas. */
    public getFittingZoom(worldSize: Size): number {
        const horizontalZoom = UnitConverter.pxToCm(this.pxSize.width) / worldSize.width;
        const verticalZoom = UnitConverter.pxToCm(this.pxSize.height) / worldSize.height;

        return Math.min(horizontalZoom, verticalZoom);
    }

    /** Viewport after dragging the world by the given distance in CSS px. */
    public movedBy(pxMovement: IVector): Viewport {
        return new Viewport(Vector.sub(this.position, this.getWorldMovement(pxMovement)), this.zoom, this.pxSize);
    }

    public getWorldMovement(pxMovement: IVector): IVector {
        return new Vector(UnitConverter.pxToCm(pxMovement.x) / this.zoom, UnitConverter.pxToCm(pxMovement.y) / this.zoom);
    }

    public getViewportPosition(worldPos: IVector): IVector {
        return new Vector(this.getViewportXPosition(worldPos.x), this.getViewportYPosition(worldPos.y));
    }

    public getViewportRect({ x, y, width, height }: Rect): Rect {
        const startX = this.getViewportXPosition(x);
        const startY = this.getViewportYPosition(y);
        const endX = this.getViewportXPosition(x + width);
        const endY = this.getViewportYPosition(y + height);

        return { x: startX, y: startY, width: endX - startX, height: endY - startY };
    }

    /** Length in CSS px of the given length in cm. */
    public getViewportLength(worldLength: number): number {
        return (worldLength / this.cmSize.width) * this.pxSize.width;
    }

    public getViewportXPosition(worldXPos: number): number {
        return ((worldXPos - this.startWorldPos.x) / this.cmSize.width) * this.pxSize.width;
    }

    public getViewportYPosition(worldYPos: number): number {
        return ((worldYPos - this.startWorldPos.y) / this.cmSize.height) * this.pxSize.height;
    }

    public getWorldPosition(viewportPos: IVector): IVector {
        return new Vector(this.getWorldXPosition(viewportPos.x), this.getWorldYPosition(viewportPos.y));
    }

    public getWorldXPosition(viewportXPos: number): number {
        return (viewportXPos / this.pxSize.width) * this.cmSize.width + this.startWorldPos.x;
    }

    public getWorldYPosition(viewportYPos: number): number {
        return (viewportYPos / this.pxSize.height) * this.cmSize.height + this.startWorldPos.y;
    }
}
