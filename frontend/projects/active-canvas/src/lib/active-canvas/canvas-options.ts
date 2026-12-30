export interface CanvasOptions {
    /** Whether the user is picking a point on the canvas; the cursor shows it. */
    isPickingPoint?: boolean;
    showGrid?: boolean;
    minZoom?: number;
    maxZoom?: number;
}

export const DEFAULT_CANVAS_OPTIONS: CanvasOptions = {
    isPickingPoint: false,
    showGrid: true,
    minZoom: 0.000_001,
    maxZoom: 1_000_000,
};
