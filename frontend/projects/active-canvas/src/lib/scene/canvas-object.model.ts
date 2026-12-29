import { IActiveCanvas } from '../active-canvas/active-canvas.interface';
import { Bounds } from '../math/bounds.model';
import { IVector } from '../math/vector.interface';
import { Viewport } from '../view/viewport.model';
import { CanvasRenderingContext } from './canvas-rendering-context';

/** Base of everything shown on the canvas. An object belongs to one canvas at a time. */
export abstract class CanvasObject {
    private parentCanvas: IActiveCanvas | null = null;

    private isVisible: boolean = true;

    /** Called by the canvas. Implement it to draw the object in CSS pixels. The canvas restores the state of the context afterwards. */
    public abstract drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void;

    /** Called by the canvas. Objects of a higher order are drawn above the others. Of equal order, the one under the pointer comes to the front. */
    public abstract getOrder(): number;

    /** Called by the canvas on every draw. World area of the object; outside the view the object is not drawn. Parts sized in pixels, such as lines, may reach up to 50 px beyond it. */
    public getBounds(): Readonly<Bounds> {
        return Bounds.unlimited;
    }

    /** Called by the canvas. An object too small on the screen does not react to the pointer. */
    public isTooSmallToReact?(viewport: Viewport): boolean;

    /** Called by the canvas. Whether the object reacts to the pointer at the given canvas point (in CSS px). Of overlapping objects the topmost one gets the pointer. */
    public isHit?(position: IVector, viewport: Viewport): boolean;

    /** Called by the canvas on every move of the pointer over the object. */
    public onHover?(position: IVector, viewport: Viewport): void;

    /** Called by the canvas when the pointer leaves the object. */
    public onLeave?(): void;

    /** Called by the canvas when the object is clicked. */
    public onClick?(position: IVector, viewport: Viewport): void;

    /** Called by the canvas on every move of a drag that started on the object, with the movement in world units. An object without it lets the drag move the view. */
    public onDrag?(movement: IVector): void;

    /** Called by the canvas when the object is added or removed. */
    public setParent(activeCanvas: IActiveCanvas | null): void {
        this.parentCanvas = activeCanvas;
    }

    public removeObject(): void {
        this.parentCanvas?.removeObject(this);
    }

    public getVisibility(): boolean {
        return this.isVisible;
    }

    public setVisibility(visibility: boolean): void {
        this.isVisible = visibility;
        this.requestRedraw();
    }

    /** Call it after a change of the object that should be seen. */
    protected requestRedraw(): void {
        this.parentCanvas?.redraw();
    }
}
