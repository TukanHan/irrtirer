import { ModelSignal, OutputEmitterRef, Signal } from '@angular/core';
import { CanvasObject } from '../../canvas-objects/canvas-object.interface';
import { IVector } from '../math/vector.interface';
import { CanvasOptions } from './canvas-options.interface';
import { CanvasToImageOptions } from './canvas-to-image-options';
import { Viewport } from './viewport.model';

export interface IActiveCanvas {
    options: ModelSignal<CanvasOptions>;
    viewport: Signal<Viewport>;

    clicked: OutputEmitterRef<IVector>;

    addCanvasObject(addedObject: CanvasObject): void;
    removeObject(removedObject: CanvasObject): void;
    removeObjects(): void;
    setViewport(zoom?: number, position?: IVector): void;
    /**
     * Requests a draw in the next animation frame; any number of requests gives a single draw.
     * Methods of the canvas and its objects request it themselves. Call it after a change they do not make, e.g. of CSS colors.
     */
    redraw(): void;
    saveAsImage(options?: CanvasToImageOptions): Promise<Blob>;
}
