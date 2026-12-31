import { ComponentRef, ViewContainerRef } from '@angular/core';
import { AttachedHtml, CanvasObject } from '../../objects/base/canvas-object';
import { Viewport } from '../../viewport/viewport';

/** Shows the components attached to objects above the canvas, each covering its object. */
export class HtmlLayer {
    private readonly components = new Map<AttachedHtml, ComponentRef<unknown>>();

    constructor(private readonly outlet: ViewContainerRef) {}

    /** Shows the components of the given objects only, stacked in the order of the objects. */
    public update(objects: CanvasObject[], viewport: Viewport): void {
        const objectsByHtml = HtmlLayer.getObjectsByShownHtml(objects);

        this.removeOthers(objectsByHtml);

        [...objectsByHtml].forEach(([html, object], order) => {
            const { style } = this.getElement(html);
            HtmlLayer.placeOverObject(style, object, viewport);
            style.zIndex = `${order}`;
        });
    }

    private static getObjectsByShownHtml(objects: CanvasObject[]): Map<AttachedHtml, CanvasObject> {
        const objectsByHtml = new Map<AttachedHtml, CanvasObject>();

        for (const object of objects) {
            const html = object.getAttachedHtml();
            if (html && object.isHtmlShown()) {
                objectsByHtml.set(html, object);
            }
        }

        return objectsByHtml;
    }

    private removeOthers(keptHtml: ReadonlyMap<AttachedHtml, CanvasObject>): void {
        for (const [html, component] of this.components) {
            if (!keptHtml.has(html)) {
                component.destroy();
                this.components.delete(html);
            }
        }
    }

    private getElement(html: AttachedHtml): HTMLElement {
        const component = this.components.get(html) ?? this.create(html);

        return component.location.nativeElement;
    }

    private create(html: AttachedHtml): ComponentRef<unknown> {
        const component = this.outlet.createComponent(html.component, { bindings: html.bindings });
        component.changeDetectorRef.detectChanges();

        const { style } = component.location.nativeElement as HTMLElement;
        style.position = 'absolute';
        style.top = '0';
        style.left = '0';

        this.components.set(html, component);

        return component;
    }

    private static placeOverObject(style: CSSStyleDeclaration, object: CanvasObject, viewport: Viewport): void {
        const { x, y, width, height } = object.getHtmlArea(viewport);

        style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
        style.width = `${width}px`;
        style.height = `${height}px`;
    }
}
