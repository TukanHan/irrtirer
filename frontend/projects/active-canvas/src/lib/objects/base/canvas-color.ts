/** Color of anything drawn on the canvas. Takes every color CSS accepts, also `var()` and `light-dark()`. */
export class CanvasColor {
    private static probe: HTMLElement | null = null;

    constructor(private readonly cssColor: string) {}

    /** Color in the current theme, in a form the canvas context understands. Call it on every draw. */
    public resolve(): string {
        const probe = CanvasColor.getProbe();
        probe.style.cssText = `color: ${this.cssColor}`;

        return getComputedStyle(probe).color;
    }

    private static getProbe(): HTMLElement {
        this.probe ??= this.createProbe();

        return this.probe;
    }

    private static createProbe(): HTMLElement {
        const probe = document.createElement('span');
        probe.hidden = true;
        document.body.append(probe);

        return probe;
    }
}
