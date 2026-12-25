import { IActiveCanvas } from '../models/canvas/active-canvas.interface';
import { Viewport } from '../models/canvas/viewport.model';
import { CanvasObject } from './canvas-object.interface';

export abstract class BaseCanvasObject implements CanvasObject {
    public parentCanvas: IActiveCanvas | null = null;

    protected isVisible: boolean = true;

    public abstract drawObject(ctx: CanvasRenderingContext2D, viewport: Viewport): void;

    public abstract getOrder(): number;

    public setParent(activeCanvas: IActiveCanvas): void {
        this.parentCanvas = activeCanvas;
    }

    public removeObject(): void {
        this.parentCanvas?.removeObject(this);
        this.parentCanvas = null;
    }

    public getVisibility(): boolean {
        return this.isVisible;
    }

    public setVisibility(visibility: boolean): void {
        this.isVisible = visibility;
        this.parentCanvas?.redraw();
    }
}
