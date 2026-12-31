import { Bounds } from '../../geometry/bounds';
import { Vector } from '../../geometry/vector';
import { CanvasObject } from '../../objects/base/canvas-object';
import { CanvasRenderingContext } from '../../objects/base/canvas-rendering-context';
import { GridObject } from '../../objects/built-in/grid-object';
import { Viewport } from '../../viewport/viewport';
import { CanvasApi } from '../canvas-api';

const DRAWING_MARGIN_PX = 50;

interface PlacedObject {
    object: CanvasObject;
    layer: number;
}

export class Scene {
    private readonly grid = new GridObject();

    private placedObjects: PlacedObject[] = [];

    private isOrderOutdated: boolean = false;

    constructor(private readonly canvas: CanvasApi) {}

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

    /** World area of all objects, also the hidden ones. */
    public getBounds(): Bounds {
        return Bounds.ofAreas(this.placedObjects.map(({ object }) => object.getBounds()));
    }

    /** Draws the object above the others of its layer. */
    public bringToFront(raisedObject: CanvasObject): void {
        const raised = this.placedObjects.find(({ object }) => object === raisedObject)!;
        this.placedObjects = this.placedObjects.filter((placed) => placed !== raised);
        this.placedObjects.push(raised);
        this.isOrderOutdated = true;
    }

    public findAt(position: Vector, viewport: Viewport): CanvasObject | null {
        this.sortObjectsWhenOutdated();

        const reactingObjects = this.placedObjects.filter(({ object }) => Scene.isReactingAt(object, position, viewport));

        return reactingObjects.at(-1)?.object ?? null;
    }

    private static isReactingAt(object: CanvasObject, position: Vector, viewport: Viewport): boolean {
        return object.getVisibility() && !object.isTooSmallForDetails?.(viewport) && !!object.isHit?.(position, viewport);
    }

    /** Draws the grid and the visible objects. Returns the drawn objects from the bottom to the top. */
    public draw(canvasContext: CanvasRenderingContext, viewport: Viewport, gridColor: string): CanvasObject[] {
        this.sortObjectsWhenOutdated();
        this.grid.gridBaseColor = gridColor;

        if (this.grid.getVisibility()) {
            Scene.drawObject(this.grid, canvasContext, viewport);
        }

        const visibleObjects = this.getVisibleObjects(viewport);
        visibleObjects.forEach((object) => Scene.drawObject(object, canvasContext, viewport));

        return visibleObjects;
    }

    private getVisibleObjects(viewport: Viewport): CanvasObject[] {
        const visibleObjects: CanvasObject[] = [];

        for (const { object } of this.placedObjects) {
            if (Scene.isVisible(object, viewport)) {
                visibleObjects.push(object);
            }
        }

        return visibleObjects;
    }

    private static drawObject(object: CanvasObject, canvasContext: CanvasRenderingContext, viewport: Viewport): void {
        canvasContext.save();
        object.drawObject(canvasContext, viewport);
        canvasContext.restore();
    }

    private static isVisible(object: CanvasObject, viewport: Viewport): boolean {
        return object.getVisibility() && viewport.isInView(object.getBounds(), DRAWING_MARGIN_PX);
    }

    private sortObjectsWhenOutdated(): void {
        if (this.isOrderOutdated) {
            this.placedObjects.sort((a, b) => a.layer - b.layer);
            this.isOrderOutdated = false;
        }
    }
}
