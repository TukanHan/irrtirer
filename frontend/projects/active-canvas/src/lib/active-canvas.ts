import {
    afterNextRender,
    afterRenderEffect,
    ChangeDetectorRef,
    Component,
    computed,
    DestroyRef,
    ElementRef,
    inject,
    model,
    OnDestroy,
    OnInit,
    output,
    signal,
    viewChild,
} from '@angular/core';
import { CanvasObject } from './canvas-objects/canvas-object.model';
import { GridObject } from './canvas-objects/grid-object.model';
import { DEFAULT_CANVAS_OPTIONS } from './constants/canvas-options.const';
import { IActiveCanvas } from './models/canvas/active-canvas.interface';
import { CanvasOptions } from './models/canvas/canvas-options.interface';
import { CanvasRenderingContext } from './models/canvas/canvas-rendering-context';
import { CanvasToImageOptions } from './models/canvas/canvas-to-image-options';
import { Viewport } from './models/canvas/viewport.model';
import { Bounds } from './models/math/bounds.model';
import { Size } from './models/math/size.interface';
import { IVector } from './models/math/vector.interface';
import { Vector } from './models/math/vector.model';

const DRAWING_MARGIN_PX = 50;

const WHEEL_ZOOM_SPEED = 0.001;

const ZOOM_SMOOTHING_TIME_MS = 45;

const ZOOM_PRECISION = 0.001;

const TRAVEL_SMOOTHING_TIME_MS = 45;

const TRAVEL_PRECISION = 0.0001;

const SHOWN_AREA_MARGIN_RATIO = 1.1;

interface ZoomAnimation {
    targetZoom: number;
    cursorPosition: IVector;
    speed: number;
    lastStepTime: number;
}

interface Travel {
    targetPosition: IVector;
    targetZoom: number;
    remainingPart: number;
    speed: number;
    lastStepTime: number;
}

interface MotionStep {
    distance: number;
    speed: number;
}

@Component({
    selector: 'ac-active-canvas',
    template: `<canvas #canvas></canvas>`,
    styleUrl: 'active-canvas.css',
})
export class ActiveCanvas implements IActiveCanvas, OnInit, OnDestroy {
    public readonly clicked = output<IVector>();

    public readonly options = model<CanvasOptions>({});

    private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

    private readonly currentOptions = computed<Required<CanvasOptions>>(
        () =>
            ({
                ...DEFAULT_CANVAS_OPTIONS,
                ...this.options(),
            }) as Required<CanvasOptions>,
    );

    private readonly _viewport = signal<Viewport>(new Viewport(Vector.zero, 1, { width: 0, height: 0 }));

    public readonly viewport = this._viewport.asReadonly();

    private lastDragPosition: IVector | null = null;

    private readonly ctx = computed<CanvasRenderingContext2D>(() => this.canvas().nativeElement.getContext('2d')!);

    private gridObject?: GridObject;

    private canvasObjects: CanvasObject[] = [];

    private isOrderOutdated: boolean = false;

    private readonly handleMouseUp: () => void = this.onMouseUp.bind(this);

    private readonly handleMouseMove: (event: MouseEvent) => void = this.onMouseMove.bind(this);

    private readonly handleMouseDown: (event: MouseEvent) => void = this.onMouseDown.bind(this);

    private readonly handleWheelMove: (event: WheelEvent) => void = this.onWheelMove.bind(this);

    private readonly resizeObserver = new ResizeObserver(() => this.updateCanvasSize());

    private pendingFrameId: number | null = null;

    private zoomAnimation: ZoomAnimation | null = null;

    private travel: Travel | null = null;

    private readonly cd = inject(ChangeDetectorRef);

    private readonly destroyRef = inject(DestroyRef);

    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

    protected readonly configChangeEffect = afterRenderEffect(() => {
        this.configureCanvas();
        this.redraw();
    });

    constructor() {
        afterNextRender(() => this.updateCanvasSize());
    }

    public ngOnInit(): void {
        this.canvas().nativeElement.addEventListener('wheel', this.handleWheelMove);
        this.canvas().nativeElement.addEventListener('mousedown', this.handleMouseDown);
        window.addEventListener('mousemove', this.handleMouseMove);
        window.addEventListener('mouseup', this.handleMouseUp);
        this.resizeObserver.observe(this.canvas().nativeElement);
    }

    private configureCanvas(): void {
        this.configureGrid();
    }

    private configureGrid(): void {
        this.gridObject?.removeObject();
        const options = this.currentOptions();

        if (options.showGrid) {
            this.gridObject = new GridObject();
            this.addCanvasObject(this.gridObject);
        }
    }

    public ngOnDestroy(): void {
        this.canvas().nativeElement.removeEventListener('wheel', this.handleWheelMove);
        this.canvas().nativeElement.removeEventListener('mousedown', this.handleMouseDown);
        window.removeEventListener('mousemove', this.handleMouseMove);
        window.removeEventListener('mouseup', this.handleMouseUp);
        this.resizeObserver.unobserve(this.canvas().nativeElement);
        this.cancelPendingFrame();
    }

    private onWheelMove(event: WheelEvent): void {
        const viewport = this._viewport();
        const cursorPosition = new Vector(event.offsetX, event.offsetY);
        const previousTargetZoom = this.zoomAnimation?.targetZoom ?? viewport.zoom;
        const targetZoom = this.limitZoom(previousTargetZoom * Math.exp(-event.deltaY * WHEEL_ZOOM_SPEED));

        this.travel = null;
        if (ActiveCanvas.isReducedMotionPreferred()) {
            this.zoomAnimation = null;
            this._viewport.set(viewport.zoomedAt(cursorPosition, targetZoom));
        } else {
            const { speed, lastStepTime } = this.zoomAnimation ?? { speed: 0, lastStepTime: performance.now() };
            this.zoomAnimation = { targetZoom, cursorPosition, speed, lastStepTime };
        }

        this.redraw();
        event.preventDefault();
    }

    private advanceZoomAnimation(): void {
        if (!this.zoomAnimation) {
            return;
        }

        const { targetZoom, cursorPosition, speed, lastStepTime } = this.zoomAnimation;
        const viewport = this._viewport();
        const currentTime = performance.now();
        const elapsed = (currentTime - lastStepTime) / ZOOM_SMOOTHING_TIME_MS;
        const step = ActiveCanvas.stepTowardsTarget({ distance: Math.log(viewport.zoom / targetZoom), speed }, elapsed);
        const isFinished = ActiveCanvas.isTargetReached(step, ZOOM_PRECISION);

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
        const step = ActiveCanvas.stepTowardsTarget({ distance: remainingPart, speed }, elapsed);

        if (ActiveCanvas.isTargetReached(step, TRAVEL_PRECISION)) {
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

    private static isReducedMotionPreferred(): boolean {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    private stopMotion(): void {
        this.zoomAnimation = null;
        this.travel = null;
    }

    private limitZoom(zoom: number): number {
        const { minZoom, maxZoom } = this.currentOptions();
        return Math.min(Math.max(zoom, minZoom), maxZoom);
    }

    private onMouseDown(event: MouseEvent): void {
        this.clicked.emit(this._viewport().getWorldPosition(new Vector(event.offsetX, event.offsetY)));
        if (this.currentOptions().isMovable === false) {
            return;
        }

        this.stopMotion();
        document.body.style.cursor = 'grab';
        this.lastDragPosition = { x: event.clientX, y: event.clientY };
        this.cd.markForCheck();
    }

    private onMouseMove(event: MouseEvent): void {
        if (this.currentOptions().isMovable === false) {
            return;
        }

        if (this.lastDragPosition) {
            const dragPosition = new Vector(event.clientX, event.clientY);
            const movement = Vector.sub(dragPosition, this.lastDragPosition);

            this.stopMotion();
            this.lastDragPosition = dragPosition;
            this._viewport.set(this._viewport().movedBy(movement));
            this.redraw();
        }
    }

    private onMouseUp(): void {
        document.body.style.cursor = '';
        this.lastDragPosition = null;
        this.cd.markForCheck();
    }

    private updateCanvasSize(): void {
        const canvas = this.canvas().nativeElement;
        const { width, height } = canvas.getBoundingClientRect();

        canvas.width = Math.round(width * window.devicePixelRatio);
        canvas.height = Math.round(height * window.devicePixelRatio);
        this.ctx().scale(canvas.width / width, canvas.height / height);

        const viewport = this._viewport();
        this._viewport.set(new Viewport(viewport.position, viewport.zoom, { width, height }));
        this.draw();
    }

    public setViewport(zoom: number | null = null, position: IVector | null = null): void {
        this.stopMotion();
        const viewport = this._viewport();
        this._viewport.set(new Viewport(position ?? viewport.position, zoom ?? viewport.zoom, viewport.pxSize));
        this.redraw();
    }

    public showArea({ minX, minY, maxX, maxY }: Readonly<Bounds>, motion: 'smooth' | 'instant' = 'smooth'): void {
        const { pxSize } = this._viewport();
        const areaSize: Size = { width: maxX - minX, height: maxY - minY };
        const hasCanvasSize = pxSize.width > 0 && pxSize.height > 0;
        if (!hasCanvasSize || !ActiveCanvas.isSizeLimited(areaSize)) {
            return;
        }

        const position = new Vector((minX + maxX) / 2, (minY + maxY) / 2);
        const zoom = this.calculateZoomForArea(areaSize);

        if (motion === 'instant' || ActiveCanvas.isReducedMotionPreferred()) {
            this.setViewport(zoom, position);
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

    private startTravel(targetPosition: IVector, targetZoom: number): void {
        this.stopMotion();

        const { position, zoom } = this._viewport();
        if (zoom === targetZoom && Vector.areEqual(position, targetPosition)) {
            return;
        }

        this.travel = { targetPosition, targetZoom, remainingPart: 1, speed: 0, lastStepTime: performance.now() };
        this.redraw();
    }

    public addCanvasObject(addedObject: CanvasObject): void {
        addedObject.removeObject();
        this.canvasObjects.push(addedObject);
        this.isOrderOutdated = true;
        addedObject.setParent(this);
        this.redraw();
    }

    public removeObject(removedObject: CanvasObject): void {
        if (!this.canvasObjects.includes(removedObject)) {
            return;
        }

        removedObject.setParent(null);
        this.canvasObjects = this.canvasObjects.filter((canvasObj) => canvasObj !== removedObject);
        this.redraw();
    }

    public removeObjects(): void {
        const removedObjects = this.canvasObjects.filter((object) => object !== this.gridObject);
        removedObjects.forEach((object) => object.setParent(null));

        this.canvasObjects = this.canvasObjects.filter((object) => object === this.gridObject);
        this.redraw();
    }

    public redraw(): void {
        if (this.destroyRef.destroyed || this.pendingFrameId !== null) {
            return;
        }

        this.pendingFrameId = requestAnimationFrame(() => {
            this.advanceZoomAnimation();
            this.advanceTravel();
            this.draw();
        });
        this.cd.markForCheck();
    }

    private draw(): void {
        this.cancelPendingFrame();

        const canvasContext = this.ctx();
        const viewport = this._viewport();
        canvasContext.clearRect(0, 0, viewport.pxSize.width, viewport.pxSize.height);
        this.drawObjects(canvasContext, viewport);

        if (this.zoomAnimation || this.travel) {
            this.redraw();
        }
    }

    private cancelPendingFrame(): void {
        if (this.pendingFrameId !== null) {
            cancelAnimationFrame(this.pendingFrameId);
            this.pendingFrameId = null;
        }
    }

    public saveAsImage(options?: CanvasToImageOptions): Promise<Blob> {
        const viewport = this._viewport();
        const scaleFactor = options?.scaleFactor ?? 1.0;

        const offscreenCanvas = new OffscreenCanvas(viewport.pxSize.width * scaleFactor, viewport.pxSize.height * scaleFactor);
        const canvasContext = offscreenCanvas.getContext('2d')!;
        canvasContext.scale(scaleFactor, scaleFactor);

        const backgroundColor = options?.transparentBackground ? 'transparent' : this.readHostColor('--ac-snapshot-background');
        ActiveCanvas.drawBackground(canvasContext, viewport.pxSize, backgroundColor);
        this.drawObjects(canvasContext, viewport);

        return offscreenCanvas.convertToBlob({ type: 'image/png' });
    }

    private readHostColor(propertyName: string): string {
        return getComputedStyle(this.host.nativeElement).getPropertyValue(propertyName);
    }

    private drawObjects(canvasContext: CanvasRenderingContext, viewport: Viewport): void {
        this.sortObjectsWhenOutdated();

        if (this.gridObject) {
            this.gridObject.gridBaseColor = this.readHostColor('--ac-grid-color');
        }

        for (const object of this.canvasObjects) {
            if (object.getVisibility() && viewport.isInView(object.getBounds(), DRAWING_MARGIN_PX)) {
                canvasContext.save();
                object.drawObject(canvasContext, viewport);
                canvasContext.restore();
            }
        }
    }

    private sortObjectsWhenOutdated(): void {
        if (this.isOrderOutdated) {
            this.canvasObjects.sort((a, b) => a.getOrder() - b.getOrder());
            this.isOrderOutdated = false;
        }
    }

    private static drawBackground(canvasContext: CanvasRenderingContext, pxSize: Size, backgroundColor: string): void {
        canvasContext.clearRect(0, 0, pxSize.width, pxSize.height);
        canvasContext.fillStyle = backgroundColor;
        canvasContext.fillRect(0, 0, pxSize.width, pxSize.height);
    }
}
