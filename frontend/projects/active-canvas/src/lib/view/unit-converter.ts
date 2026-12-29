const CM_PER_INCH = 2.54;
const CSS_PX_PER_INCH = 96;
const CM_PER_CSS_PX = CM_PER_INCH / CSS_PX_PER_INCH;

export class UnitConverter {
    public static pxToCm(px: number): number {
        return px * CM_PER_CSS_PX;
    }
}
