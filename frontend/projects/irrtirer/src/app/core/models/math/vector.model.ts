import { IVector, Vector as CanvasVector } from 'active-canvas';

export class Vector extends CanvasVector {
    public static restore(obj: IVector): void {
        Object.setPrototypeOf(obj, Vector.prototype);
    }
}
