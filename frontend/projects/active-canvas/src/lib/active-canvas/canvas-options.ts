export interface CanvasOptions {
    /** Whether a click on the canvas does something; the cursor shows it. */
    isClickable?: boolean;
    showGrid?: boolean;
    minZoom?: number;
    maxZoom?: number;
}

export const DEFAULT_CANVAS_OPTIONS: CanvasOptions = {
    isClickable: false,
    showGrid: true,
    minZoom: 0.000_001,
    maxZoom: 1_000_000,
};
