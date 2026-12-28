export interface CanvasToImageOptions {
    /** Optional scale factor for the output image. Default is 1 (original size). */
    scaleFactor?: number;
    /** Exports with a transparent background instead of the `--ac-snapshot-background` color. Default is false. */
    transparentBackground?: boolean;
}
