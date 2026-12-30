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

    public draw(canvasContext: CanvasRenderingContext, viewport: Viewport, gridColor: string): void {
        this.sortObjectsWhenOutdated();
        this.grid.gridBaseColor = gridColor;

        Scene.drawWhenVisible(this.grid, canvasContext, viewport);
        this.placedObjects.forEach(({ object }) => Scene.drawWhenVisible(object, canvasContext, viewport));
    }

    public getObjectsInView(viewport: Viewport): CanvasObject[] {
        return this.placedObjects.map(({ object }) => object).filter((object) => Scene.isVisible(object, viewport));
    }

    private static drawWhenVisible(object: CanvasObject, canvasContext: CanvasRenderingContext, viewport: Viewport): void {
        if (Scene.isVisible(object, viewport)) {
            canvasContext.save();
            object.drawObject(canvasContext, viewport);
            canvasContext.restore();
        }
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
