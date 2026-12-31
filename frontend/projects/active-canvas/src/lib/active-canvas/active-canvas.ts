import {
    afterNextRender,
    afterRenderEffect,
    Component,
    computed,
    DestroyRef,
    ElementRef,
    inject,
    model,
    output,
    signal,
    viewChild,
    ViewContainerRef,
} from '@angular/core';
import { Bounds } from '../geometry/bounds';
import { Size } from '../geometry/size';
import { Vector } from '../geometry/vector';
import { CanvasObject } from '../objects/base/canvas-object';
import { CanvasRenderingContext } from '../objects/base/canvas-rendering-context';
import { CanvasApi, CanvasToImageOptions } from './canvas-api';
import { CanvasOptions, DEFAULT_CANVAS_OPTIONS } from './canvas-options';
import { CanvasInput } from './input/canvas-input';
import { Steering } from './input/steering';
import { HtmlLayer } from './scene/html-layer';
import { Scene } from './scene/scene';
import { Camera } from './view/camera';

@Component({
    selector: 'ac-active-canvas',
    template: `
        <canvas #canvas></canvas>
        <div class="html-container">
            <ng-container #htmlOutlet />
        </div>
    `,
    styleUrl: 'active-canvas.css',
    host: {
        role: 'application',
        tabindex: '0',
        '[class.picking-point]': 'currentOptions().isPickingPoint',
        '[class.over-clickable-object]': 'hoveredObject()?.onClick',
        '[class.dragging]': 'input.isDragging()',
    },
})
export class ActiveCanvas implements CanvasApi {
    public readonly clicked = output<Vector>();

    public readonly hovered = output<Vector | null>();

    public readonly options = model<CanvasOptions>({});

    private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

    private readonly htmlOutlet = viewChild.required('htmlOutlet', { read: ViewContainerRef });

    protected readonly currentOptions = computed<Required<CanvasOptions>>(
        () =>
            ({
                ...DEFAULT_CANVAS_OPTIONS,
                ...this.options(),
            }) as Required<CanvasOptions>,
    );

    private readonly camera = new Camera(this.currentOptions, () => this.redraw());

    public readonly viewport = this.camera.viewport;

    private readonly steering = new Steering((movement, zoomRatio, zoomPoint) => {
        this.camera.pan(movement);
        this.camera.zoom(zoomPoint, zoomRatio);
    });

    protected readonly input = new CanvasInput({
        onHover: (position) => this.hover(position),
        onLeave: () => this.leaveCanvas(),
        onPress: (position, button) => this.press(position, button),
        onRelease: () => this.release(),
        onClick: (position) => this.click(position),
        onDrag: (movement) => this.drag(movement),
        onZoom: (position, zoomRatio) => this.zoom(position, zoomRatio),
        onSteer: (panDirection, zoomDirection) => this.steer(panDirection, zoomDirection),
    });

    protected readonly hoveredObject = signal<CanvasObject | null>(null);

    private pressedObject: CanvasObject | null = null;

    private pointerPosition: Vector | null = null;

    private readonly ctx = computed<CanvasRenderingContext2D>(() => this.canvas().nativeElement.getContext('2d')!);

    private readonly scene = new Scene(this);

    private readonly htmlLayer = computed(() => new HtmlLayer(this.htmlOutlet()));

    private readonly resizeObserver = new ResizeObserver(() => this.updateCanvasSize());

    private pendingFrameId: number | null = null;

    private readonly destroyRef = inject(DestroyRef);

    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

    protected readonly configChangeEffect = afterRenderEffect(() => {
        this.scene.setGridVisibility(this.currentOptions().showGrid);
        this.redraw();
    });

    constructor() {
        afterNextRender(() => this.connectCanvas());
    }

    private connectCanvas(): void {
        const canvas = this.canvas().nativeElement;

        this.input.connect(this.host.nativeElement, canvas, this.destroyRef);
        this.resizeObserver.observe(canvas);
        this.updateCanvasSize();

        this.destroyRef.onDestroy(() => {
            this.resizeObserver.disconnect();
            this.cancelPendingFrame();
        });
    }

    private hover(position: Vector): void {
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
        this.hovered.emit(object ? null : this.viewport().getWorldPosition(position));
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
        this.hovered.emit(null);
    }

    private leaveHoveredObject(): void {
        this.hoveredObject()?.onLeave?.();
        this.hoveredObject.set(null);
    }

    private zoom(position: Vector, zoomRatio: number): void {
        this.pointerPosition = position;
        this.steering.pushZoom(position, zoomRatio);
        this.redraw();
    }

    private steer(panDirection: Vector, zoomDirection: number): void {
        const { width, height } = this.viewport().pxSize;
        const center = new Vector(width / 2, height / 2);

        this.steering.steer(panDirection, zoomDirection, center);
        this.redraw();
    }

    private stopMotion(): void {
        this.camera.stop();
        this.steering.stop();
    }

    private press(position: Vector, button: 'left' | 'middle'): void {
        this.stopMotion();

        this.pressedObject = button === 'left' ? this.scene.findAt(position, this.viewport()) : null;
        this.pressedObject?.onPress?.();
    }

    private release(): void {
        this.pressedObject?.onRelease?.();
        this.pressedObject = null;
    }

    private drag(movement: Vector): void {
        this.hovered.emit(null);

        if (this.pressedObject?.onDrag) {
            this.pressedObject.onDrag(this.viewport().getWorldMovement(movement));
        } else {
            this.stopMotion();
            this.camera.pan(movement);
        }
    }

    private click(position: Vector): void {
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

    public focus(): void {
        this.host.nativeElement.focus({ focusVisible: true });
    }

    public setViewport(zoom: number | null = null, position: Vector | null = null): void {
        this.steering.stop();
        this.camera.setView(zoom, position);
    }

    public showArea(area: Readonly<Bounds>, motion: 'smooth' | 'instant' = 'smooth'): void {
        this.steering.stop();
        this.camera.showArea(area, motion);
    }

    public getObjectsBounds(): Bounds {
        return this.scene.getBounds();
    }

    public addCanvasObject(addedObject: CanvasObject, layer: number): void {
        this.scene.add(addedObject, layer);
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
            this.steering.advance();
            this.draw();
        });
    }

    private draw(): void {
        this.updateHoveredObject();
        this.cancelPendingFrame();

        const canvasContext = this.ctx();
        const { width, height } = this.viewport().pxSize;
        canvasContext.clearRect(0, 0, width, height);
        const drawnObjects = this.drawScene(canvasContext);
        this.htmlLayer().update(drawnObjects, this.viewport());

        if (this.camera.isMoving() || this.steering.isMoving()) {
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

    private drawScene(canvasContext: CanvasRenderingContext): CanvasObject[] {
        return this.scene.draw(canvasContext, this.viewport(), this.readHostColor('--ac-grid-color'));
    }

    private static drawBackground(canvasContext: CanvasRenderingContext, pxSize: Size, backgroundColor: string): void {
        canvasContext.clearRect(0, 0, pxSize.width, pxSize.height);
        canvasContext.fillStyle = backgroundColor;
        canvasContext.fillRect(0, 0, pxSize.width, pxSize.height);
    }
}
