import { IActiveCanvas } from '../active-canvas/active-canvas.interface';
import { IVector } from '../math/vector.interface';
import { Viewport } from '../view/viewport.model';
import { CanvasObject } from './canvas-object.model';
import { CanvasRenderingContext } from './canvas-rendering-context';
import { GridObject } from './grid-object.model';

const DRAWING_MARGIN_PX = 50;

export class Scene {
    private readonly grid = new GridObject();

    private objects: CanvasObject[] = [];

    private isOrderOutdated: boolean = false;

    constructor(private readonly canvas: IActiveCanvas) {}

    public setGridVisibility(isVisible: boolean): void {
        this.grid.setVisibility(isVisible);
    }

    public has(object: CanvasObject): boolean {
        return this.objects.includes(object);
    }

    public add(object: CanvasObject): void {
        object.removeObject();
        object.setParent(this.canvas);
        this.objects.push(object);
        this.isOrderOutdated = true;
    }

    public remove(removedObject: CanvasObject): void {
        removedObject.setParent(null);
        this.objects = this.objects.filter((object) => object !== removedObject);
    }

    public clear(): void {
        this.objects.forEach((object) => object.setParent(null));
        this.objects = [];
    }

    /** Draws the object above the others of the same order. */
    public bringToFront(raisedObject: CanvasObject): void {
        this.objects = this.objects.filter((object) => object !== raisedObject);
        this.objects.push(raisedObject);
        this.isOrderOutdated = true;
    }

    public findAt(position: IVector, viewport: Viewport): CanvasObject | null {
        this.sortObjectsWhenOutdated();

        return this.objects.filter((object) => Scene.isReactingAt(object, position, viewport)).at(-1) ?? null;
    }

    private static isReactingAt(object: CanvasObject, position: IVector, viewport: Viewport): boolean {
        return object.getVisibility() && !object.isTooSmallToReact?.(viewport) && !!object.isHit?.(position, viewport);
    }

    public draw(canvasContext: CanvasRenderingContext, viewport: Viewport, gridColor: string): void {
        this.sortObjectsWhenOutdated();
        this.grid.gridBaseColor = gridColor;

        Scene.drawWhenVisible(this.grid, canvasContext, viewport);
        this.objects.forEach((object) => Scene.drawWhenVisible(object, canvasContext, viewport));
    }

    private static drawWhenVisible(object: CanvasObject, canvasContext: CanvasRenderingContext, viewport: Viewport): void {
        if (object.getVisibility() && viewport.isInView(object.getBounds(), DRAWING_MARGIN_PX)) {
            canvasContext.save();
            object.drawObject(canvasContext, viewport);
            canvasContext.restore();
        }
    }

    private sortObjectsWhenOutdated(): void {
        if (this.isOrderOutdated) {
            this.objects.sort((a, b) => a.getOrder() - b.getOrder());
            this.isOrderOutdated = false;
        }
    }
}
