import { signal, Signal } from '@angular/core';
import { Bounds } from '../../geometry/bounds';
import { Size } from '../../geometry/size';
import { Vector } from '../../geometry/vector';
import { isReducedMotionPreferred } from '../../motion/reduced-motion';
import { Viewport } from '../../viewport/viewport';
import { CanvasOptions } from '../canvas-options';

const ZOOM_SMOOTHING_TIME_MS = 45;

const ZOOM_PRECISION = 0.001;

const TRAVEL_SMOOTHING_TIME_MS = 45;

const TRAVEL_PRECISION = 0.0001;

const SHOWN_AREA_MARGIN_RATIO = 1.1;

interface ZoomAnimation {
    targetZoom: number;
    cursorPosition: Vector;
    speed: number;
    lastStepTime: number;
}

interface Travel {
    targetPosition: Vector;
    targetZoom: number;
    remainingPart: number;
    speed: number;
    lastStepTime: number;
}

interface MotionStep {
    distance: number;
    speed: number;
}

type ZoomLimits = Required<Pick<CanvasOptions, 'minZoom' | 'maxZoom'>>;

export class Camera {
    private readonly _viewport = signal<Viewport>(new Viewport(Vector.zero, 1, { width: 0, height: 0 }));

    public readonly viewport = this._viewport.asReadonly();

    private zoomAnimation: ZoomAnimation | null = null;

    private travel: Travel | null = null;

    constructor(
        private readonly zoomLimits: Signal<ZoomLimits>,
        private readonly requestFrame: () => void,
    ) {}

    public isMoving(): boolean {
        return this.zoomAnimation !== null || this.travel !== null;
    }

    public stop(): void {
        this.zoomAnimation = null;
        this.travel = null;
    }

    public resize(pxSize: Size): void {
        const { position, zoom } = this._viewport();
        this._viewport.set(new Viewport(position, zoom, pxSize));
    }

    public advance(): void {
        this.advanceZoomAnimation();
        this.advanceTravel();
    }

    public pan(movement: Vector): void {
        this.travel = null;
        this._viewport.set(this._viewport().movedBy(movement));
        this.requestFrame();
    }

    /** Unlike `zoom`, it takes effect at once. An ongoing zoom animation goes on, with its target changed by the same ratio. */
    public zoomAtCenter(zoomRatio: number): void {
        const { position, zoom, pxSize } = this._viewport();

        this.travel = null;
        if (this.zoomAnimation) {
            const targetZoom = this.limitZoom(this.zoomAnimation.targetZoom * zoomRatio);
            this.zoomAnimation = { ...this.zoomAnimation, targetZoom };
        }
        this._viewport.set(new Viewport(position, this.limitZoom(zoom * zoomRatio), pxSize));
        this.requestFrame();
    }

    public zoom(cursorPosition: Vector, zoomRatio: number): void {
        const viewport = this._viewport();
        const previousTargetZoom = this.zoomAnimation?.targetZoom ?? viewport.zoom;
        const targetZoom = this.limitZoom(previousTargetZoom * zoomRatio);

        this.travel = null;
        if (isReducedMotionPreferred()) {
            this.zoomAnimation = null;
            this._viewport.set(viewport.zoomedAt(cursorPosition, targetZoom));
        } else {
            const { speed, lastStepTime } = this.zoomAnimation ?? { speed: 0, lastStepTime: performance.now() };
            this.zoomAnimation = { targetZoom, cursorPosition, speed, lastStepTime };
        }

        this.requestFrame();
    }

    private advanceZoomAnimation(): void {
        if (!this.zoomAnimation) {
            return;
        }

        const { targetZoom, cursorPosition, speed, lastStepTime } = this.zoomAnimation;
        const viewport = this._viewport();
        const currentTime = performance.now();
        const elapsed = (currentTime - lastStepTime) / ZOOM_SMOOTHING_TIME_MS;
        const step = Camera.stepTowardsTarget({ distance: Math.log(viewport.zoom / targetZoom), speed }, elapsed);
        const isFinished = Camera.isTargetReached(step, ZOOM_PRECISION);

        const zoom = isFinished ? targetZoom : targetZoom * Math.exp(step.distance);
        this._viewport.set(viewport.zoomedAt(cursorPosition, zoom));
        this.zoomAnimation = isFinished ? null : { targetZoom, cursorPosition, speed: step.speed, lastStepTime: currentTime };
    }

    private advanceTravel(): void {
        if (!this.travel) {
            return;
        }

        const { targetPosition, targetZoom, remainingPart, speed, lastStepTime } = this.travel;
        const viewport = this._viewport();
        const currentTime = performance.now();
        const elapsed = (currentTime - lastStepTime) / TRAVEL_SMOOTHING_TIME_MS;
        const step = Camera.stepTowardsTarget({ distance: remainingPart, speed }, elapsed);

        if (Camera.isTargetReached(step, TRAVEL_PRECISION)) {
            this.travel = null;
            this._viewport.set(new Viewport(targetPosition, targetZoom, viewport.pxSize));
        } else {
            const progress = 1 - step.distance / remainingPart;
            this.travel = { targetPosition, targetZoom, remainingPart: step.distance, speed: step.speed, lastStepTime: currentTime };
            this._viewport.set(viewport.movedTowards(targetPosition, targetZoom, progress));
        }
    }

    private static stepTowardsTarget({ distance, speed }: MotionStep, elapsed: number): MotionStep {
        const damping = Math.exp(-elapsed);
        const speedChange = (speed + distance) * elapsed;

        return { distance: (distance + speedChange) * damping, speed: (speed - speedChange) * damping };
    }

    private static isTargetReached({ distance, speed }: MotionStep, precision: number): boolean {
        return Math.abs(distance) < precision && Math.abs(speed) < precision;
    }

    private limitZoom(zoom: number): number {
        const { minZoom, maxZoom } = this.zoomLimits();
        return Math.min(Math.max(zoom, minZoom), maxZoom);
    }

    public setView(zoom: number | null = null, position: Vector | null = null): void {
        this.stop();
        const viewport = this._viewport();
        this._viewport.set(new Viewport(position ?? viewport.position, zoom ?? viewport.zoom, viewport.pxSize));
        this.requestFrame();
    }

    public showArea({ minX, minY, maxX, maxY }: Readonly<Bounds>, motion: 'smooth' | 'instant' = 'smooth'): void {
        const { pxSize } = this._viewport();
        const areaSize: Size = { width: maxX - minX, height: maxY - minY };
        const hasCanvasSize = pxSize.width > 0 && pxSize.height > 0;
        if (!hasCanvasSize || !Camera.isSizeLimited(areaSize)) {
            return;
        }

        const position = new Vector((minX + maxX) / 2, (minY + maxY) / 2);
        const zoom = this.calculateZoomForArea(areaSize);

        if (motion === 'instant' || isReducedMotionPreferred()) {
            this.setView(zoom, position);
        } else {
            this.startTravel(position, zoom);
        }
    }

    private static isSizeLimited({ width, height }: Size): boolean {
        return width >= 0 && height >= 0 && Number.isFinite(width) && Number.isFinite(height);
    }

    private calculateZoomForArea({ width, height }: Size): number {
        const viewport = this._viewport();
        const isPoint = width === 0 && height === 0;
        const sizeWithMargin: Size = { width: width * SHOWN_AREA_MARGIN_RATIO, height: height * SHOWN_AREA_MARGIN_RATIO };

        return this.limitZoom(isPoint ? viewport.zoom : viewport.getFittingZoom(sizeWithMargin));
    }

    private startTravel(targetPosition: Vector, targetZoom: number): void {
        this.stop();

        const { position, zoom } = this._viewport();
        if (zoom === targetZoom && Vector.areEqual(position, targetPosition)) {
            return;
        }

        this.travel = { targetPosition, targetZoom, remainingPart: 1, speed: 0, lastStepTime: performance.now() };
        this.requestFrame();
    }
}
