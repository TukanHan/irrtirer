import { ModelSignal, OutputEmitterRef, Signal } from '@angular/core';
import { Bounds } from '../geometry/bounds';
import { Vector } from '../geometry/vector';
import { CanvasObject } from '../objects/base/canvas-object';
import { Viewport } from '../viewport/viewport';
import { CanvasOptions } from './canvas-options';

export interface CanvasToImageOptions {
    /** Optional scale factor for the output image. Default is 1 (original size). */
    scaleFactor?: number;
    /** Exports with a transparent background instead of the `--ac-snapshot-background` color. Default is false. */
    transparentBackground?: boolean;
}

export interface CanvasApi {
    options: ModelSignal<CanvasOptions>;
    viewport: Signal<Viewport>;

    /** World point of a click that hit no object. */
    clicked: OutputEmitterRef<Vector>;

    /** World point under a pointer that is over no object, also when the view moves under a still pointer. Null over an object, during a drag and outside the canvas. */
    hovered: OutputEmitterRef<Vector | null>;

    /** Lets the keyboard steer the view and shows the focus ring. */
    focus(): void;

    /**
     * @param addedObject goes to the top of its layer, also when added again
     * @param layer a higher one is drawn above the others
     */
    addCanvasObject(addedObject: CanvasObject, layer: number): void;
    removeObject(removedObject: CanvasObject): void;
    removeObjects(): void;
    setViewport(zoom?: number, position?: Vector): void;
    /**
     * Centers the view on the given world area and zooms so that the whole area fits with a small margin.
     * A single point is centered at the current zoom. An empty or unlimited area leaves the view as it is.
     */
    showArea(area: Readonly<Bounds>, motion?: 'smooth' | 'instant'): void;
    /** World area of all objects, also the hidden ones. The area of an empty canvas is ignored by `showArea`. */
    getObjectsBounds(): Bounds;
    /**
     * Requests a draw in the next animation frame; any number of requests gives a single draw.
     * Methods of the canvas and its objects request it themselves. Call it after a change they do not make, e.g. of CSS colors.
     */
    redraw(): void;
    saveAsImage(options?: CanvasToImageOptions): Promise<Blob>;
}
