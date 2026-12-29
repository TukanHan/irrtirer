import { signal } from '@angular/core';
import { IVector } from '../math/vector.interface';
import { Vector } from '../math/vector.model';

const LEFT_BUTTON = 0;

const MIDDLE_BUTTON = 1;

const DRAG_THRESHOLD_PX = 4;

const WHEEL_ZOOM_SPEED = 0.001;

/** Positions and movements are in CSS px. */
export interface CanvasGestures {
    onHover: (position: IVector) => void;
    onLeave: () => void;
    onPress: (position: IVector, button: 'left' | 'middle') => void;
    onClick: (position: IVector) => void;
    onDrag: (movement: IVector) => void;
    onZoom: (position: IVector, zoomRatio: number) => void;
}

interface Press {
    button: number;
    canvasPosition: IVector;
    lastPosition: IVector;
}

export class CanvasInput {
    private readonly _isDragging = signal<boolean>(false);

    public readonly isDragging = this._isDragging.asReadonly();

    private press: Press | null = null;

    constructor(private readonly gestures: CanvasGestures) {}

    public connect(canvas: HTMLCanvasElement): void {
        canvas.addEventListener('wheel', this.handleWheel);
        canvas.addEventListener('mousedown', this.handleMouseDown);
        canvas.addEventListener('mousemove', this.handleCanvasMouseMove);
        canvas.addEventListener('mouseleave', this.gestures.onLeave);
        window.addEventListener('mousemove', this.handleMouseMove);
        window.addEventListener('mouseup', this.handleMouseUp);
    }

    public disconnect(canvas: HTMLCanvasElement): void {
        canvas.removeEventListener('wheel', this.handleWheel);
        canvas.removeEventListener('mousedown', this.handleMouseDown);
        canvas.removeEventListener('mousemove', this.handleCanvasMouseMove);
        canvas.removeEventListener('mouseleave', this.gestures.onLeave);
        window.removeEventListener('mousemove', this.handleMouseMove);
        window.removeEventListener('mouseup', this.handleMouseUp);
    }

    private readonly handleWheel = (event: WheelEvent): void => {
        const position = new Vector(event.offsetX, event.offsetY);
        const zoomRatio = Math.exp(-event.deltaY * WHEEL_ZOOM_SPEED);

        event.preventDefault();
        this.gestures.onZoom(position, zoomRatio);
    };

    private readonly handleMouseDown = (event: MouseEvent): void => {
        const isPressStart = this.press === null && (event.button === LEFT_BUTTON || event.button === MIDDLE_BUTTON);
        if (!isPressStart) {
            return;
        }

        if (event.button === MIDDLE_BUTTON) {
            event.preventDefault();
        }

        const canvasPosition = new Vector(event.offsetX, event.offsetY);
        this.press = {
            button: event.button,
            canvasPosition,
            lastPosition: new Vector(event.clientX, event.clientY),
        };
        this.gestures.onPress(canvasPosition, event.button === LEFT_BUTTON ? 'left' : 'middle');
    };

    private readonly handleCanvasMouseMove = (event: MouseEvent): void => {
        if (!this.press) {
            this.gestures.onHover(new Vector(event.offsetX, event.offsetY));
        }
    };

    private readonly handleMouseMove = (event: MouseEvent): void => {
        if (!this.press) {
            return;
        }

        const position = new Vector(event.clientX, event.clientY);
        const movement = Vector.sub(position, this.press.lastPosition);
        if (!this.isDragging() && Math.hypot(movement.x, movement.y) < DRAG_THRESHOLD_PX) {
            return;
        }

        this.press.lastPosition = position;
        this._isDragging.set(true);
        this.gestures.onDrag(movement);
    };

    private readonly handleMouseUp = (event: MouseEvent): void => {
        if (this.press?.button !== event.button) {
            return;
        }

        const { button, canvasPosition } = this.press;
        const isClick = button === LEFT_BUTTON && !this.isDragging();
        this.press = null;
        this._isDragging.set(false);

        if (isClick) {
            this.gestures.onClick(canvasPosition);
        }
    };
}
