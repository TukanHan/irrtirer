import { Binding, Type } from '@angular/core';
import { Bounds } from '../../geometry/bounds';
import { Rect } from '../../geometry/rect';
import { Vector } from '../../geometry/vector';
import { Viewport } from '../../viewport/viewport';
import { CanvasRenderingContext } from './canvas-rendering-context';

/** What an object needs from the canvas it belongs to. */
export interface ParentCanvas {
    removeObject(object: CanvasObject): void;
    redraw(): void;
}

export interface AttachedHtml {
    component: Type<unknown>;
    bindings: Binding[];
}

/** Base of everything shown on the canvas. An object belongs to one canvas at a time. */
export abstract class CanvasObject {
    private parentCanvas: ParentCanvas | null = null;

    private isVisible: boolean = true;

    private attachedHtml: AttachedHtml | null = null;

    /** Called by the canvas. Implement it to draw the object in CSS pixels. The canvas restores the state of the context afterwards. */
    public abstract drawObject(ctx: CanvasRenderingContext, viewport: Viewport): void;

    /** Called by the canvas on every draw. World area of the object; outside the view the object is not drawn. Parts sized in pixels, such as lines, may reach up to 50 px beyond it. */
    public getBounds(): Readonly<Bounds> {
        return Bounds.unlimited;
    }

    /** Called by the canvas. An object too small on the screen does not react to the pointer and shows only its shape, without details such as a frame. */
    public isTooSmallForDetails?(viewport: Viewport): boolean;

    /** Called by the canvas. Whether the object reacts to the pointer at the given canvas point (in CSS px). Of overlapping objects the topmost one gets the pointer. */
    public isHit?(position: Vector, viewport: Viewport): boolean;

    /** Called by the canvas on every move of the pointer over the object. */
    public onHover?(position: Vector, viewport: Viewport): void;

    /** Called by the canvas when the pointer leaves the object. */
    public onLeave?(): void;

    /** Called by the canvas when the object is clicked. */
    public onClick?(position: Vector, viewport: Viewport): void;

    /** Called by the canvas on every move of a drag that started on the object, with the movement in world units. An object without it lets the drag move the view. */
    public onDrag?(movement: Vector): void;

    /** Called by the canvas when the object is added or removed. */
    public setParent(parentCanvas: ParentCanvas | null): void {
        this.parentCanvas = parentCanvas;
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

    /** Shows the component above the canvas, in a box covering the object. Place it with CSS and fade it with `--ac-object-opacity`. */
    public attachHtml(component: Type<unknown>, bindings: Binding[] = []): void {
        this.attachedHtml = { component, bindings };
        this.requestRedraw();
    }

    public getAttachedHtml(): AttachedHtml | null {
        return this.attachedHtml;
    }

    /** Called by the canvas on every draw. Area in CSS px covered by the box with the attached component. */
    public getHtmlArea(viewport: Viewport): Rect {
        const { minX, minY, maxX, maxY } = this.getBounds();

        return viewport.getViewportRect({ x: minX, y: minY, width: maxX - minX, height: maxY - minY });
    }

    /** Called by the canvas on every draw. Value of `--ac-object-opacity` for the attached component, from 0 to 1. At 0 the component is removed. */
    public getHtmlOpacity(): number {
        return 1;
    }

    /** Call it after a change of the object that should be seen. */
    protected requestRedraw(): void {
        this.parentCanvas?.redraw();
    }
}
