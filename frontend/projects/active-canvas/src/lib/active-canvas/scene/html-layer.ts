import { ComponentRef, ViewContainerRef } from '@angular/core';
import { CanvasObject } from '../../objects/base/canvas-object';
import { Viewport } from '../../viewport/viewport';

/** Shows the HTML of objects above the canvas, each component covering its object. */
export class HtmlLayer {
    private readonly components = new Map<CanvasObject, ComponentRef<unknown>>();

    constructor(private readonly outlet: ViewContainerRef) {}

    /** Shows the HTML of the given objects only, stacked in the order of the objects. */
    public update(objects: CanvasObject[], viewport: Viewport): void {
        const objectsWithHtml = objects.filter((object) => object.createHtml && object.isHtmlShown());

        this.removeOthers(new Set(objectsWithHtml));

        objectsWithHtml.forEach((object, order) => {
            const { style } = this.getElement(object);
            HtmlLayer.placeOverObject(style, object, viewport);
            style.zIndex = `${order}`;
        });
    }

    private removeOthers(keptObjects: ReadonlySet<CanvasObject>): void {
        for (const [object, component] of this.components) {
            if (!keptObjects.has(object)) {
                component.destroy();
                this.components.delete(object);
            }
        }
    }

    private getElement(object: CanvasObject): HTMLElement {
        const component = this.components.get(object) ?? this.createComponent(object);

        return component.location.nativeElement;
    }

    private createComponent(object: CanvasObject): ComponentRef<unknown> {
        const { component: type, bindings } = object.createHtml!();
        const component = this.outlet.createComponent(type, { bindings });
        component.changeDetectorRef.detectChanges();

        const { style } = component.location.nativeElement as HTMLElement;
        style.position = 'absolute';
        style.top = '0';
        style.left = '0';

        this.components.set(object, component);

        return component;
    }

    private static placeOverObject(style: CSSStyleDeclaration, object: CanvasObject, viewport: Viewport): void {
        const { x, y, width, height } = object.getHtmlArea(viewport);

        style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
        style.width = `${width}px`;
        style.height = `${height}px`;
    }
}
