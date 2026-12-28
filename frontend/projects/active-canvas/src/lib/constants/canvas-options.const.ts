import { CanvasOptions } from '../models/canvas/canvas-options.interface';

export const DEFAULT_CANVAS_OPTIONS: CanvasOptions = {
    isClickable: false,
    showGrid: true,
    minZoom: 0.000_001,
    maxZoom: 1_000_000,
};
