import { signal, Signal } from '@angular/core';
import { Bounds } from '../../geometry/bounds';
import { Size } from '../../geometry/size';
import { Vector } from '../../geometry/vector';
import { approachTarget, isTargetReached } from '../../motion/approach';
import { isReducedMotionPreferred } from '../../motion/reduced-motion';
import { Viewport } from '../../viewport/viewport';
import { CanvasOptions } from '../canvas-options';

const TRAVEL_SMOOTHING_TIME_MS = 45;

const TRAVEL_PRECISION = 0.0001;

const SHOWN_AREA_MARGIN_RATIO = 1.1;

interface Travel {
    targetPosition: Vector;
    targetZoom: number;
    remainingPart: number;
    speed: number;
    lastStepTime: number;
}

type ZoomLimits = Required<Pick<CanvasOptions, 'minZoom' | 'maxZoom'>>;

export class Camera {
    private readonly _viewport = signal<Viewport>(new Viewport(Vector.zero, 1, { width: 0, height: 0 }));

    public readonly viewport = this._viewport.asReadonly();

    private travel: Travel | null = null;

    constructor(
        private readonly zoomLimits: Signal<ZoomLimits>,
        private readonly requestFrame: () => void,
    ) {}

    public isMoving(): boolean {
        return this.travel !== null;
    }

    public stop(): void {
        this.travel = null;
    }

    public resize(pxSize: Size): void {
        const { position, zoom } = this._viewport();
        this._viewport.set(new Viewport(position, zoom, pxSize));
    }

    public pan(movement: Vector): void {
        this.travel = null;
        this._viewport.set(this._viewport().movedBy(movement));
        this.requestFrame();
    }

    /** The world point under the given canvas point (in CSS px) stays in place. */
    public zoom(position: Vector, zoomRatio: number): void {
        const viewport = this._viewport();

        this.travel = null;
        this._viewport.set(viewport.zoomedAt(position, this.limitZoom(viewport.zoom * zoomRatio)));
        this.requestFrame();
    }

    public advance(): void {
        if (!this.travel) {
            return;
        }

        const { targetPosition, targetZoom, remainingPart, speed, lastStepTime } = this.travel;
        const viewport = this._viewport();
        const currentTime = performance.now();
        const elapsed = (currentTime - lastStepTime) / TRAVEL_SMOOTHING_TIME_MS;
        const step = approachTarget({ distance: remainingPart, speed }, elapsed);

        if (isTargetReached(step, TRAVEL_PRECISION)) {
            this.travel = null;
            this._viewport.set(new Viewport(targetPosition, targetZoom, viewport.pxSize));
        } else {
            const progress = 1 - step.distance / remainingPart;
            this.travel = { targetPosition, targetZoom, remainingPart: step.distance, speed: step.speed, lastStepTime: currentTime };
            this._viewport.set(viewport.movedTowards(targetPosition, targetZoom, progress));
        }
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
