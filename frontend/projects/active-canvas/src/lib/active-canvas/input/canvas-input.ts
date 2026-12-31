import { DestroyRef, signal } from '@angular/core';
import { Vector } from '../../geometry/vector';

const LEFT_BUTTON = 0;

const MIDDLE_BUTTON = 1;

const DRAG_THRESHOLD_PX = 4;

const WHEEL_ZOOM_SPEED = 0.001;

const PINCH_ZOOM_SPEED = 0.01;

const MAX_PINCH_DELTA = 10;

const ZOOM_DIRECTIONS_BY_KEY: ReadonlyMap<string, number> = new Map([
    ['+', 1],
    ['=', 1],
    ['-', -1],
]);

const PAN_DIRECTIONS_BY_KEY: ReadonlyMap<string, Vector> = new Map([
    ['ArrowLeft', new Vector(-1, 0)],
    ['ArrowRight', new Vector(1, 0)],
    ['ArrowUp', new Vector(0, -1)],
    ['ArrowDown', new Vector(0, 1)],
]);

/** Positions and movements are in CSS px. */
export interface CanvasGestures {
    onHover: (position: Vector) => void;
    onLeave: () => void;
    onPress: (position: Vector, button: 'left' | 'middle') => void;
    onRelease: () => void;
    onClick: (position: Vector) => void;
    onDrag: (movement: Vector) => void;
    onZoom: (position: Vector, zoomRatio: number) => void;
    /** Directions summed over all held keys, zero when none is held. A positive zoom direction brings the view closer. */
    onSteer: (panDirection: Vector, zoomDirection: number) => void;
}

interface Press {
    button: number;
    canvasPosition: Vector;
    lastPosition: Vector;
}

export class CanvasInput {
    private readonly _isDragging = signal<boolean>(false);

    public readonly isDragging = this._isDragging.asReadonly();

    private press: Press | null = null;

    /** By code, as the key of a held button changes with Shift. */
    private readonly heldKeysByCode = new Map<string, string>();

    constructor(private readonly gestures: CanvasGestures) {}

    public connect(host: HTMLElement, canvas: HTMLCanvasElement, destroyRef: DestroyRef): void {
        const abortController = new AbortController();
        const options = { signal: abortController.signal };

        host.addEventListener('keydown', this.handleKeyDown, options);
        host.addEventListener('keyup', this.handleKeyUp, options);
        host.addEventListener('blur', this.handleBlur, options);
        host.addEventListener('mousedown', this.handleMouseDown, options);
        canvas.addEventListener('wheel', this.handleWheel, options);
        canvas.addEventListener('pointerdown', this.handlePointerDown, options);
        canvas.addEventListener('pointermove', this.handlePointerMove, options);
        canvas.addEventListener('pointerup', this.handlePointerUp, options);
        canvas.addEventListener('pointercancel', this.handlePointerCancel, options);
        canvas.addEventListener('pointerleave', this.gestures.onLeave, options);

        destroyRef.onDestroy(() => abortController.abort());
    }

    private readonly handleKeyDown = (event: KeyboardEvent): void => {
        const isBrowserShortcut = event.ctrlKey || event.metaKey || event.altKey;
        if (isBrowserShortcut || this.press) {
            return;
        }

        if (PAN_DIRECTIONS_BY_KEY.has(event.key) || ZOOM_DIRECTIONS_BY_KEY.has(event.key)) {
            event.preventDefault();
            this.heldKeysByCode.set(event.code, event.key);
            this.steerWithHeldKeys();
        }
    };

    private readonly handleKeyUp = (event: KeyboardEvent): void => {
        if (this.heldKeysByCode.delete(event.code)) {
            this.steerWithHeldKeys();
        }
    };

    private readonly handleBlur = (): void => {
        if (this.heldKeysByCode.size > 0) {
            this.heldKeysByCode.clear();
            this.steerWithHeldKeys();
        }
    };

    private steerWithHeldKeys(): void {
        let panDirection = Vector.zero;
        let zoomDirection = 0;

        for (const key of this.heldKeysByCode.values()) {
            panDirection = Vector.add(panDirection, PAN_DIRECTIONS_BY_KEY.get(key) ?? Vector.zero);
            zoomDirection += ZOOM_DIRECTIONS_BY_KEY.get(key) ?? 0;
        }

        this.gestures.onSteer(panDirection, zoomDirection);
    }

    private readonly handleWheel = (event: WheelEvent): void => {
        const position = new Vector(event.offsetX, event.offsetY);

        event.preventDefault();
        this.gestures.onZoom(position, CanvasInput.getZoomRatio(event));
    };

    private static getZoomRatio({ deltaY, ctrlKey: isPinch }: WheelEvent): number {
        if (isPinch) {
            const pinchDelta = Math.min(Math.max(deltaY, -MAX_PINCH_DELTA), MAX_PINCH_DELTA);
            return Math.exp(-pinchDelta * PINCH_ZOOM_SPEED);
        }

        return Math.exp(-deltaY * WHEEL_ZOOM_SPEED);
    }

    private readonly handleMouseDown = (event: MouseEvent): void => {
        event.preventDefault();
        CanvasInput.releaseFocusOutside(event.currentTarget as HTMLElement);
    };

    private static releaseFocusOutside(host: HTMLElement): void {
        const focusedElement = document.activeElement;
        if (focusedElement instanceof HTMLElement && focusedElement !== host) {
            focusedElement.blur();
        }
    }

    private readonly handlePointerDown = (event: PointerEvent): void => {
        const isPressStart = this.press === null && (event.button === LEFT_BUTTON || event.button === MIDDLE_BUTTON);
        if (!isPressStart) {
            return;
        }

        (event.currentTarget as HTMLCanvasElement).setPointerCapture(event.pointerId);
        this.heldKeysByCode.clear();

        const canvasPosition = new Vector(event.offsetX, event.offsetY);
        this.press = {
            button: event.button,
            canvasPosition,
            lastPosition: new Vector(event.clientX, event.clientY),
        };
        this.gestures.onPress(canvasPosition, event.button === LEFT_BUTTON ? 'left' : 'middle');
    };

    private readonly handlePointerMove = (event: PointerEvent): void => {
        if (this.press) {
            this.drag(this.press, new Vector(event.clientX, event.clientY));
        } else {
            this.gestures.onHover(new Vector(event.offsetX, event.offsetY));
        }
    };

    private drag(press: Press, position: Vector): void {
        const movement = Vector.sub(position, press.lastPosition);
        if (!this.isDragging() && Math.hypot(movement.x, movement.y) < DRAG_THRESHOLD_PX) {
            return;
        }

        press.lastPosition = position;
        this._isDragging.set(true);
        this.gestures.onDrag(movement);
    }

    private readonly handlePointerUp = (event: PointerEvent): void => {
        const press = this.press;
        const isClick = press?.button === LEFT_BUTTON && !this.isDragging();
        this.endPress();
        this.gestures.onHover(new Vector(event.offsetX, event.offsetY));

        if (isClick) {
            this.gestures.onClick(press.canvasPosition);
        }
    };

    private readonly handlePointerCancel = (): void => this.endPress();

    private endPress(): void {
        this.press = null;
        this._isDragging.set(false);
        this.gestures.onRelease();
    }
}
