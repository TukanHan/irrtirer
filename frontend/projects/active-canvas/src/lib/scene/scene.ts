import { IActiveCanvas } from '../active-canvas/active-canvas.interface';
import { IVector } from '../math/vector.interface';
import { Viewport } from '../view/viewport.model';
import { CanvasObject } from './canvas-object.model';
import { CanvasRenderingContext } from './canvas-rendering-context';
import { GridObject } from './grid-object.model';

const DRAWING_MARGIN_PX = 50;

interface PlacedObject {
    object: CanvasObject;
    layer: number;
}

export class Scene {
    private readonly grid = new GridObject();

    private placedObjects: PlacedObject[] = [];

    private isOrderOutdated: boolean = false;

    constructor(private readonly canvas: IActiveCanvas) {}

    public setGridVisibility(isVisible: boolean): void {
        this.grid.setVisibility(isVisible);
    }

    public has(object: CanvasObject): boolean {
        return this.placedObjects.some((placed) => placed.object === object);
    }

    public add(object: CanvasObject, layer: number): void {
        object.removeObject();
        object.setParent(this.canvas);
        this.placedObjects.push({ object, layer });
        this.isOrderOutdated = true;
    }

    public remove(removedObject: CanvasObject): void {
        removedObject.setParent(null);
        this.placedObjects = this.placedObjects.filter(({ object }) => object !== removedObject);
    }

    public clear(): void {
        this.placedObjects.forEach(({ object }) => object.setParent(null));
        this.placedObjects = [];
    }

    /** Draws the object above the others of its layer. */
    public bringToFront(raisedObject: CanvasObject): void {
        const raised = this.placedObjects.find(({ object }) => object === raisedObject)!;
        this.placedObjects = this.placedObjects.filter((placed) => placed !== raised);
        this.placedObjects.push(raised);
        this.isOrderOutdated = true;
    }

    public findAt(position: IVector, viewport: Viewport): CanvasObject | null {
        this.sortObjectsWhenOutdated();

        const reactingObjects = this.placedObjects.filter(({ object }) => Scene.isReactingAt(object, position, viewport));

        return reactingObjects.at(-1)?.object ?? null;
    }

    private static isReactingAt(object: CanvasObject, position: IVector, viewport: Viewport): boolean {
        return object.getVisibility() && !object.isTooSmallToReact?.(viewport) && !!object.isHit?.(position, viewport);
    }

    public draw(canvasContext: CanvasRenderingContext, viewport: Viewport, gridColor: string): void {
        this.sortObjectsWhenOutdated();
        this.grid.gridBaseColor = gridColor;

        Scene.drawWhenVisible(this.grid, canvasContext, viewport);
        this.placedObjects.forEach(({ object }) => Scene.drawWhenVisible(object, canvasContext, viewport));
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
            this.placedObjects.sort((a, b) => a.layer - b.layer);
            this.isOrderOutdated = false;
        }
    }
}
