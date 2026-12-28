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
    viewChild,
} from '@angular/core';
import { Camera } from './camera';
import { CanvasInput } from './canvas-input';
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

const DRAWING_MARGIN_PX = 50;

@Component({
    selector: 'ac-active-canvas',
    template: `<canvas #canvas [style.cursor]="cursor()"></canvas>`,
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

    private readonly camera = new Camera(this.currentOptions, () => this.redraw());

    public readonly viewport = this.camera.viewport;

    private readonly input = new CanvasInput({
        onPress: () => this.camera.stop(),
        onClick: (position) => this.clicked.emit(this.viewport().getWorldPosition(position)),
        onDrag: (movement) => this.camera.pan(movement),
        onZoom: (position, zoomRatio) => this.camera.zoom(position, zoomRatio),
    });

    protected readonly cursor = computed<string>(() => {
        if (this.input.isDragging()) {
            return 'grabbing';
        }

        return this.currentOptions().isClickable ? 'crosshair' : 'grab';
    });

    private readonly ctx = computed<CanvasRenderingContext2D>(() => this.canvas().nativeElement.getContext('2d')!);

    private gridObject?: GridObject;

    private canvasObjects: CanvasObject[] = [];

    private isOrderOutdated: boolean = false;

    private readonly resizeObserver = new ResizeObserver(() => this.updateCanvasSize());

    private pendingFrameId: number | null = null;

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
        this.input.connect(this.canvas().nativeElement);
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
        this.input.disconnect(this.canvas().nativeElement);
        this.resizeObserver.unobserve(this.canvas().nativeElement);
        this.cancelPendingFrame();
    }

    private updateCanvasSize(): void {
        const canvas = this.canvas().nativeElement;
        const { width, height } = canvas.getBoundingClientRect();

        canvas.width = Math.round(width * window.devicePixelRatio);
        canvas.height = Math.round(height * window.devicePixelRatio);
        this.ctx().scale(canvas.width / width, canvas.height / height);

        this.camera.resize({ width, height });
        this.draw();
    }

    public setViewport(zoom: number | null = null, position: IVector | null = null): void {
        this.camera.setView(zoom, position);
    }

    public showArea(area: Readonly<Bounds>, motion: 'smooth' | 'instant' = 'smooth'): void {
        this.camera.showArea(area, motion);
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
            this.camera.advance();
            this.draw();
        });
        this.cd.markForCheck();
    }

    private draw(): void {
        this.cancelPendingFrame();

        const canvasContext = this.ctx();
        const viewport = this.viewport();
        canvasContext.clearRect(0, 0, viewport.pxSize.width, viewport.pxSize.height);
        this.drawObjects(canvasContext, viewport);

        if (this.camera.isMoving()) {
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
        const viewport = this.viewport();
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
