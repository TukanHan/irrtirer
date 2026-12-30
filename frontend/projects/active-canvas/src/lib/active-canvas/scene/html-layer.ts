import { CanvasObject } from '../../objects/base/canvas-object';
import { Viewport } from '../../viewport/viewport';

/** Shows the HTML attached to objects above the canvas, each element in a box covering its object. */
export class HtmlLayer {
    private readonly boxesByElement = new Map<HTMLElement, HTMLElement>();

    constructor(private readonly container: HTMLElement) {}

    /** Shows the HTML of the given objects only. */
    public update(objects: CanvasObject[], viewport: Viewport): void {
        const objectsWithHtml = objects.filter((object) => object.getAttachedHtml() && object.getHtmlOpacity() > 0);

        this.removeOtherElements(objectsWithHtml.map((object) => object.getAttachedHtml()!));
        objectsWithHtml.forEach((object) => this.placeBox(this.getBox(object.getAttachedHtml()!), object, viewport));
    }

    private removeOtherElements(keptElements: HTMLElement[]): void {
        for (const [element, box] of this.boxesByElement) {
            if (!keptElements.includes(element)) {
                box.remove();
                this.boxesByElement.delete(element);
            }
        }
    }

    private getBox(element: HTMLElement): HTMLElement {
        return this.boxesByElement.get(element) ?? this.createBox(element);
    }

    private createBox(element: HTMLElement): HTMLElement {
        const box = document.createElement('div');
        box.style.position = 'absolute';
        box.append(element);

        this.container.append(box);
        this.boxesByElement.set(element, box);

        return box;
    }

    private placeBox(box: HTMLElement, object: CanvasObject, viewport: Viewport): void {
        const { x, y, width, height } = object.getHtmlArea(viewport);

        box.style.transform = `translate(${x}px, ${y}px)`;
        box.style.width = `${width}px`;
        box.style.height = `${height}px`;
        box.style.opacity = object.getHtmlOpacity().toString();
    }
}
