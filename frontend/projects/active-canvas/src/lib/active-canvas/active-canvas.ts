import {
    afterNextRender,
    afterRenderEffect,
    ChangeDetectorRef,
    Component,
    computed,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    model,
    OnDestroy,
    OnInit,
    output,
    signal,
    untracked,
    viewChild,
} from '@angular/core';
import { Bounds } from '../math/bounds.model';
import { Size } from '../math/size.interface';
import { IVector } from '../math/vector.interface';
import { CanvasObject } from '../scene/canvas-object.model';
import { CanvasRenderingContext } from '../scene/canvas-rendering-context';
import { Scene } from '../scene/scene';
import { Camera } from '../view/camera';
import { IActiveCanvas } from './active-canvas.interface';
import { CanvasInput } from './canvas-input';
import { DEFAULT_CANVAS_OPTIONS } from './canvas-options.const';
import { CanvasOptions } from './canvas-options.interface';
import { CanvasToImageOptions } from './canvas-to-image-options';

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
        onHover: (position) => this.hover(position),
        onLeave: () => this.leaveCanvas(),
        onPress: (position, button) => this.press(position, button),
        onClick: (position) => this.click(position),
        onDrag: (movement) => this.drag(movement),
        onZoom: (position, zoomRatio) => this.zoom(position, zoomRatio),
    });

    private readonly hoveredObject = signal<CanvasObject | null>(null);

    private draggedObject: CanvasObject | null = null;

    private pointerPosition: IVector | null = null;

    protected readonly cursor = computed<string>(() => {
        if (this.input.isDragging()) {
            return 'grabbing';
        }

        if (this.hoveredObject()?.onClick) {
            return 'pointer';
        }

        return this.currentOptions().isClickable ? 'crosshair' : 'grab';
    });

    private readonly ctx = computed<CanvasRenderingContext2D>(() => this.canvas().nativeElement.getContext('2d')!);

    private readonly scene = new Scene(this);

    private readonly resizeObserver = new ResizeObserver(() => this.updateCanvasSize());

    private pendingFrameId: number | null = null;

    private readonly cd = inject(ChangeDetectorRef);

    private readonly destroyRef = inject(DestroyRef);

    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

    protected readonly configChangeEffect = afterRenderEffect(() => {
        this.scene.setGridVisibility(this.currentOptions().showGrid);
        this.redraw();
    });

    protected readonly viewportChangeEffect = effect(() => {
        this.viewport();
        untracked(() => this.updateHoveredObject());
    });

    constructor() {
        afterNextRender(() => this.updateCanvasSize());
    }

    public ngOnInit(): void {
        this.input.connect(this.canvas().nativeElement);
        this.resizeObserver.observe(this.canvas().nativeElement);
    }

    public ngOnDestroy(): void {
        this.input.disconnect(this.canvas().nativeElement);
        this.resizeObserver.unobserve(this.canvas().nativeElement);
        this.cancelPendingFrame();
    }

    private hover(position: IVector): void {
        this.pointerPosition = position;
        this.updateHoveredObject();
    }

    private updateHoveredObject(): void {
        const position = this.pointerPosition;
        if (!position || this.input.isDragging()) {
            return;
        }

        const object = this.scene.findAt(position, this.viewport());
        if (object !== this.hoveredObject()) {
            this.leaveHoveredObject();
            this.enterObject(object);
        }

        object?.onHover?.(position, this.viewport());
    }

    private enterObject(object: CanvasObject | null): void {
        this.hoveredObject.set(object);

        if (object) {
            this.scene.bringToFront(object);
            this.redraw();
        }
    }

    private leaveCanvas(): void {
        this.pointerPosition = null;
        this.leaveHoveredObject();
    }

    private leaveHoveredObject(): void {
        this.hoveredObject()?.onLeave?.();
        this.hoveredObject.set(null);
    }

    private zoom(position: IVector, zoomRatio: number): void {
        this.pointerPosition = position;
        this.camera.zoom(position, zoomRatio);
    }

    private press(position: IVector, button: 'left' | 'middle'): void {
        this.camera.stop();

        const object = button === 'left' ? this.scene.findAt(position, this.viewport()) : null;
        this.draggedObject = object?.onDrag ? object : null;
    }

    private drag(movement: IVector): void {
        if (this.draggedObject) {
            this.draggedObject.onDrag?.(this.viewport().getWorldMovement(movement));
        } else {
            this.camera.pan(movement);
        }
    }

    private click(position: IVector): void {
        const object = this.scene.findAt(position, this.viewport());

        if (object) {
            object.onClick?.(position, this.viewport());
        } else {
            this.clicked.emit(this.viewport().getWorldPosition(position));
        }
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
        this.scene.add(addedObject);
        this.redraw();
    }

    public removeObject(removedObject: CanvasObject): void {
        if (this.scene.has(removedObject)) {
            this.scene.remove(removedObject);
            this.redraw();
        }
    }

    public removeObjects(): void {
        this.scene.clear();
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
        const { width, height } = this.viewport().pxSize;
        canvasContext.clearRect(0, 0, width, height);
        this.drawScene(canvasContext);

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
        this.drawScene(canvasContext);

        return offscreenCanvas.convertToBlob({ type: 'image/png' });
    }

    private readHostColor(propertyName: string): string {
        return getComputedStyle(this.host.nativeElement).getPropertyValue(propertyName);
    }

    private drawScene(canvasContext: CanvasRenderingContext): void {
        this.scene.draw(canvasContext, this.viewport(), this.readHostColor('--ac-grid-color'));
    }

    private static drawBackground(canvasContext: CanvasRenderingContext, pxSize: Size, backgroundColor: string): void {
        canvasContext.clearRect(0, 0, pxSize.width, pxSize.height);
        canvasContext.fillStyle = backgroundColor;
        canvasContext.fillRect(0, 0, pxSize.width, pxSize.height);
    }
}
