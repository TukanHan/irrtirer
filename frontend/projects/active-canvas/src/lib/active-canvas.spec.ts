import { ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { fireEvent, render } from '@testing-library/angular';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ActiveCanvas } from './active-canvas';
import { CanvasObject } from './canvas-objects/canvas-object.model';
import { CanvasRenderingContext } from './models/canvas/canvas-rendering-context';
import { Viewport } from './models/canvas/viewport.model';

class TestObject extends CanvasObject {
    public readonly drawObject = vi.fn<(ctx: CanvasRenderingContext, viewport: Viewport) => void>();

    constructor(private readonly order: number = 0) {
        super();
    }

    public getOrder(): number {
        return this.order;
    }
}

interface RenderedCanvas {
    fixture: ComponentFixture<ActiveCanvas>;
    activeCanvas: ActiveCanvas;
    object: TestObject;
    canvas: HTMLCanvasElement;
}

describe('ActiveCanvas', () => {
    let triggerResize: () => void;

    beforeEach(() => {
        vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
        vi.stubGlobal(
            'ResizeObserver',
            class {
                public readonly observe = vi.fn();
                public readonly unobserve = vi.fn();

                constructor(callback: () => void) {
                    triggerResize = callback;
                }
            },
        );
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    async function renderWithObject(): Promise<RenderedCanvas> {
        const { fixture, container } = await render(ActiveCanvas);
        const activeCanvas = fixture.componentInstance;
        const object = new TestObject();
        activeCanvas.addCanvasObject(object);
        vi.advanceTimersToNextFrame();
        object.drawObject.mockClear();

        return { fixture, activeCanvas, object, canvas: container.querySelector('canvas')! };
    }

    it('should create', async () => {
        const { fixture } = await render(ActiveCanvas);

        expect(fixture.componentInstance).toBeTruthy();
    });

    it('knows the canvas size right after rendering, before any resize is observed', async () => {
        vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 800, 600));

        const { fixture } = await render(ActiveCanvas);

        expect(fixture.componentInstance.viewport().pxSize).toEqual({ width: 800, height: 600 });
    });

    it('draws many changes made in one frame once, with the latest viewport', async () => {
        const { activeCanvas, object } = await renderWithObject();

        for (const zoom of [2, 3, 4]) {
            activeCanvas.setViewport(zoom);
        }
        expect(object.drawObject).not.toHaveBeenCalled();
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledExactlyOnceWith(expect.anything(), activeCanvas.viewport());
    });

    it.each<{ change: string; apply: (activeCanvas: ActiveCanvas, object: TestObject) => void }>([
        { change: 'the viewport is set', apply: (activeCanvas) => activeCanvas.setViewport(2) },
        { change: 'an object is added', apply: (activeCanvas) => activeCanvas.addCanvasObject(new TestObject()) },
        { change: 'an object is removed', apply: (_, object) => object.removeObject() },
        { change: 'all objects are removed', apply: (activeCanvas) => activeCanvas.removeObjects() },
        { change: 'an object is hidden', apply: (_, object) => object.setVisibility(false) },
    ])('draws once when $change', async ({ apply }) => {
        const { activeCanvas, object, canvas } = await renderWithObject();
        const clearRect = vi.spyOn(canvas.getContext('2d')!, 'clearRect').mockClear();

        apply(activeCanvas, object);
        vi.advanceTimersToNextFrame();

        expect(clearRect).toHaveBeenCalledOnce();
    });

    it.each<{ way: string; remove: (activeCanvas: ActiveCanvas, object: TestObject) => void }>([
        { way: 'by itself', remove: (_, object) => object.removeObject() },
        { way: 'through the canvas', remove: (activeCanvas, object) => activeCanvas.removeObject(object) },
        { way: 'with all objects', remove: (activeCanvas) => activeCanvas.removeObjects() },
    ])('no longer draws or redraws for an object removed $way', async ({ remove }) => {
        const { activeCanvas, object } = await renderWithObject();
        remove(activeCanvas, object);
        vi.advanceTimersToNextFrame();
        const redraw = vi.spyOn(activeCanvas, 'redraw');

        object.setVisibility(true);
        activeCanvas.setViewport(2);
        vi.advanceTimersToNextFrame();

        expect(redraw).toHaveBeenCalledOnce();
        expect(object.drawObject).not.toHaveBeenCalled();
    });

    it('draws and redraws for a removed object after it is added again', async () => {
        const { activeCanvas, object } = await renderWithObject();

        activeCanvas.removeObjects();
        activeCanvas.addCanvasObject(object);
        vi.advanceTimersToNextFrame();
        object.setVisibility(true);
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledTimes(2);
    });

    it('draws an object added twice only once', async () => {
        const { activeCanvas, object } = await renderWithObject();

        activeCanvas.addCanvasObject(object);
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledOnce();
    });

    it('takes over an object from another canvas', async () => {
        const { fixture } = await render('<ac-active-canvas /><ac-active-canvas />', { imports: [ActiveCanvas] });
        const [previousCanvas, nextCanvas] = fixture.debugElement
            .queryAll(By.directive(ActiveCanvas))
            .map((element): ActiveCanvas => element.componentInstance);
        const object = new TestObject();
        previousCanvas.addCanvasObject(object);

        nextCanvas.addCanvasObject(object);
        previousCanvas.removeObjects();
        previousCanvas.removeObject(object);
        vi.advanceTimersToNextFrame();
        object.setVisibility(true);
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledTimes(2);
    });

    describe('draw order', () => {
        async function renderWithUnorderedObjects(): Promise<{ activeCanvas: ActiveCanvas; drawn: string[] }> {
            const { fixture } = await render(ActiveCanvas);
            const activeCanvas = fixture.componentInstance;
            const drawn: string[] = [];

            const addObject = (name: string, order: number): void => {
                const object = new TestObject(order);
                object.drawObject.mockImplementation(() => drawn.push(name));
                activeCanvas.addCanvasObject(object);
            };
            addObject('top', 2);
            addObject('first middle', 1);
            addObject('bottom', 0);
            addObject('second middle', 1);

            return { activeCanvas, drawn };
        }

        const expectedOrder = ['bottom', 'first middle', 'second middle', 'top'];

        it('follows the order of objects and, when equal, the order of adding', async () => {
            const { drawn } = await renderWithUnorderedObjects();

            vi.advanceTimersToNextFrame();

            expect(drawn).toEqual(expectedOrder);
        });

        it('is the same in an image saved before the next frame', async () => {
            vi.stubGlobal(
                'OffscreenCanvas',
                class {
                    public readonly getContext = (): CanvasRenderingContext2D => document.createElement('canvas').getContext('2d')!;
                    public readonly convertToBlob = async (): Promise<Blob> => new Blob();
                },
            );
            const { activeCanvas, drawn } = await renderWithUnorderedObjects();

            await activeCanvas.saveAsImage();

            expect(drawn).toEqual(expectedOrder);
        });
    });

    it('draws again when a redraw is requested after the previous frame', async () => {
        const { activeCanvas, object } = await renderWithObject();

        activeCanvas.redraw();
        vi.advanceTimersToNextFrame();
        activeCanvas.redraw();
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledTimes(2);
    });

    it('draws once per wheel move', async () => {
        const { fixture, object, canvas } = await renderWithObject();

        fireEvent.wheel(canvas, { deltaY: 100 });
        vi.advanceTimersToNextFrame();
        await fixture.whenStable();
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledOnce();
    });

    it('redraws when the options change', async () => {
        const { fixture, activeCanvas, object } = await renderWithObject();

        activeCanvas.options.set({ showGrid: false });
        await fixture.whenStable();
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledOnce();
    });

    it('draws immediately on resize and drops the pending frame', async () => {
        const { activeCanvas, object } = await renderWithObject();

        activeCanvas.redraw();
        triggerResize();
        expect(object.drawObject).toHaveBeenCalledOnce();
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledOnce();
    });

    it('does not draw after it is destroyed', async () => {
        const { fixture, activeCanvas, object } = await renderWithObject();

        activeCanvas.redraw();
        fixture.destroy();
        activeCanvas.redraw();
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).not.toHaveBeenCalled();
    });
});
