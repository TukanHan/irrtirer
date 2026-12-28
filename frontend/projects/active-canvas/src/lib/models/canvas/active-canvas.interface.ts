import { ModelSignal, OutputEmitterRef, Signal } from '@angular/core';
import { CanvasObject } from '../../canvas-objects/canvas-object.model';
import { Bounds } from '../math/bounds.model';
import { IVector } from '../math/vector.interface';
import { CanvasOptions } from './canvas-options.interface';
import { CanvasToImageOptions } from './canvas-to-image-options';
import { Viewport } from './viewport.model';

export interface IActiveCanvas {
    options: ModelSignal<CanvasOptions>;
    viewport: Signal<Viewport>;

    /** World point of a click that hit no object. */
    clicked: OutputEmitterRef<IVector>;

    addCanvasObject(addedObject: CanvasObject): void;
    removeObject(removedObject: CanvasObject): void;
    removeObjects(): void;
    setViewport(zoom?: number, position?: IVector): void;
    /**
     * Centers the view on the given world area and zooms so that the whole area fits with a small margin.
     * A single point is centered at the current zoom. An empty or unlimited area leaves the view as it is.
     */
    showArea(area: Readonly<Bounds>, motion?: 'smooth' | 'instant'): void;
    /**
     * Requests a draw in the next animation frame; any number of requests gives a single draw.
     * Methods of the canvas and its objects request it themselves. Call it after a change they do not make, e.g. of CSS colors.
     */
    redraw(): void;
    saveAsImage(options?: CanvasToImageOptions): Promise<Blob>;
}
