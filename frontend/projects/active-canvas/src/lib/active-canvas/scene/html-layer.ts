import { ComponentRef, ViewContainerRef } from '@angular/core';
import { AttachedHtml, CanvasObject } from '../../objects/base/canvas-object';
import { Viewport } from '../../viewport/viewport';

interface ShownHtml {
    box: HTMLElement;
    component: ComponentRef<unknown>;
}

/** Shows the components attached to objects above the canvas, each in a box covering its object. */
export class HtmlLayer {
    private readonly shownHtml = new Map<AttachedHtml, ShownHtml>();

    constructor(
        private readonly container: HTMLElement,
        private readonly viewContainer: ViewContainerRef,
    ) {}

    /** Shows the components of the given objects only. */
    public update(objects: CanvasObject[], viewport: Viewport): void {
        const objectsWithHtml = objects.filter((object) => object.getAttachedHtml() && object.getHtmlOpacity() > 0);

        this.removeOthers(objectsWithHtml.map((object) => object.getAttachedHtml()!));
        objectsWithHtml.forEach((object) => this.placeBox(this.getBox(object.getAttachedHtml()!), object, viewport));
    }

    private removeOthers(keptHtml: AttachedHtml[]): void {
        for (const [html, { box, component }] of this.shownHtml) {
            if (!keptHtml.includes(html)) {
                component.destroy();
                box.remove();
                this.shownHtml.delete(html);
            }
        }
    }

    private getBox(html: AttachedHtml): HTMLElement {
        const { box } = this.shownHtml.get(html) ?? this.show(html);

        return box;
    }

    private show(html: AttachedHtml): ShownHtml {
        const component = this.viewContainer.createComponent(html.component, { bindings: html.bindings });
        component.changeDetectorRef.detectChanges();

        const box = document.createElement('div');
        box.style.position = 'absolute';
        box.append(component.location.nativeElement);
        this.container.append(box);

        const shownHtml = { box, component };
        this.shownHtml.set(html, shownHtml);

        return shownHtml;
    }

    private placeBox(box: HTMLElement, object: CanvasObject, viewport: Viewport): void {
        const { x, y, width, height } = object.getHtmlArea(viewport);

        box.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
        box.style.width = `${width}px`;
        box.style.height = `${height}px`;
        box.style.setProperty('--ac-object-opacity', object.getHtmlOpacity().toString());
    }
}
