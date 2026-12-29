import { ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { fireEvent, render } from '@testing-library/angular';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Bounds } from '../math/bounds.model';
import { IVector } from '../math/vector.interface';
import { CanvasObject } from '../scene/canvas-object.model';
import { CanvasRenderingContext } from '../scene/canvas-rendering-context';
import { Viewport } from '../view/viewport.model';
import { ActiveCanvas } from './active-canvas';

class TestObject extends CanvasObject {
    public readonly drawObject = vi.fn<(ctx: CanvasRenderingContext, viewport: Viewport) => void>();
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
        vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
        stubReducedMotion(false);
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

    function stubReducedMotion(matches: boolean): void {
        vi.stubGlobal(
            'matchMedia',
            vi.fn(() => ({ matches })),
        );
    }

    async function renderWithObject(): Promise<RenderedCanvas> {
        const { fixture, container } = await render(ActiveCanvas);
        const activeCanvas = fixture.componentInstance;
        const object = new TestObject();
        activeCanvas.addCanvasObject(object, 0);
        vi.advanceTimersToNextFrame();
        object.drawObject.mockClear();

        return { fixture, activeCanvas, object, canvas: container.querySelector('canvas')! };
    }

    function stubOffscreenCanvas(): void {
        vi.stubGlobal(
            'OffscreenCanvas',
            class {
                public readonly getContext = (): CanvasRenderingContext2D => document.createElement('canvas').getContext('2d')!;
                public readonly convertToBlob = async (): Promise<Blob> => new Blob();
            },
        );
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
        { change: 'an object is added', apply: (activeCanvas) => activeCanvas.addCanvasObject(new TestObject(), 0) },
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
        activeCanvas.addCanvasObject(object, 0);
        vi.advanceTimersToNextFrame();
        object.setVisibility(true);
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledTimes(2);
    });

    it('draws an object added twice only once', async () => {
        const { activeCanvas, object } = await renderWithObject();

        activeCanvas.addCanvasObject(object, 0);
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledOnce();
    });

    it('takes over an object from another canvas', async () => {
        const { fixture } = await render('<ac-active-canvas /><ac-active-canvas />', { imports: [ActiveCanvas] });
        const [previousCanvas, nextCanvas] = fixture.debugElement
            .queryAll(By.directive(ActiveCanvas))
            .map((element): ActiveCanvas => element.componentInstance);
        const object = new TestObject();
        previousCanvas.addCanvasObject(object, 0);

        nextCanvas.addCanvasObject(object, 0);
        previousCanvas.removeObjects();
        previousCanvas.removeObject(object);
        vi.advanceTimersToNextFrame();
        object.setVisibility(true);
        vi.advanceTimersToNextFrame();

        expect(object.drawObject).toHaveBeenCalledTimes(2);
    });

    describe('draw order', () => {
        async function renderWithUnorderedObjects(): Promise<{ activeCanvas: ActiveCanvas; drawn: string[]; firstMiddle: TestObject }> {
            const { fixture } = await render(ActiveCanvas);
            const activeCanvas = fixture.componentInstance;
            const drawn: string[] = [];

            const addObject = (name: string, layer: number): TestObject => {
                const object = new TestObject();
                object.drawObject.mockImplementation(() => drawn.push(name));
                activeCanvas.addCanvasObject(object, layer);

                return object;
            };
            addObject('top', 2);
            const firstMiddle = addObject('first middle', 1);
            addObject('bottom', 0);
            addObject('second middle', 1);

            return { activeCanvas, drawn, firstMiddle };
        }

        const expectedOrder = ['bottom', 'first middle', 'second middle', 'top'];

        it('follows the layers and, within a layer, the order of adding', async () => {
            const { drawn } = await renderWithUnorderedObjects();

            vi.advanceTimersToNextFrame();

            expect(drawn).toEqual(expectedOrder);
        });

        it('moves an object added again to the top of its layer', async () => {
            const { activeCanvas, drawn, firstMiddle } = await renderWithUnorderedObjects();

            activeCanvas.addCanvasObject(firstMiddle, 1);
            vi.advanceTimersToNextFrame();

            expect(drawn).toEqual(['bottom', 'second middle', 'first middle', 'top']);
        });

        it('is the same in an image saved before the next frame', async () => {
            stubOffscreenCanvas();
            const { activeCanvas, drawn } = await renderWithUnorderedObjects();

            await activeCanvas.saveAsImage();

            expect(drawn).toEqual(expectedOrder);
        });
    });

    describe('objects outside the view', () => {
        const boundsInView = new Bounds(0, 0, 1, 1);
        const boundsCloseToView = new Bounds(11, 0, 12, 1);
        const boundsOutsideView = new Bounds(1000, 0, 1001, 1);

        async function renderWithBounds(bounds: Bounds): Promise<RenderedCanvas> {
            vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 800, 600));
            const rendered = await renderWithObject();
            vi.spyOn(rendered.object, 'getBounds').mockReturnValue(bounds);

            return rendered;
        }

        it.each([
            { action: 'draws', place: 'in view', bounds: boundsInView, expectedCalls: 1 },
            { action: 'draws', place: 'whose lines may reach the view', bounds: boundsCloseToView, expectedCalls: 1 },
            { action: 'skips', place: 'outside the view', bounds: boundsOutsideView, expectedCalls: 0 },
        ])('$action an object $place', async ({ bounds, expectedCalls }) => {
            const { activeCanvas, object } = await renderWithBounds(bounds);

            activeCanvas.redraw();
            vi.advanceTimersToNextFrame();

            expect(object.drawObject).toHaveBeenCalledTimes(expectedCalls);
        });

        it('are drawn after the view moves to them', async () => {
            const { activeCanvas, object } = await renderWithBounds(boundsOutsideView);

            activeCanvas.setViewport(null, { x: 1000, y: 0 });
            vi.advanceTimersToNextFrame();

            expect(object.drawObject).toHaveBeenCalledOnce();
        });

        it('are skipped in a saved image', async () => {
            stubOffscreenCanvas();
            const { activeCanvas, object } = await renderWithBounds(boundsOutsideView);

            await activeCanvas.saveAsImage();

            expect(object.drawObject).not.toHaveBeenCalled();
        });
    });

    describe('context given to objects', () => {
        interface DrawnState {
            scale: number;
            offset: number;
            alpha: number;
        }

        function recordStates(object: TestObject): DrawnState[] {
            const states: DrawnState[] = [];
            object.drawObject.mockImplementation((ctx) => {
                const { a, e } = ctx.getTransform();
                states.push({ scale: a, offset: e, alpha: ctx.globalAlpha });
                ctx.translate(50, 50);
                ctx.globalAlpha = 0.5;
            });

            return states;
        }

        it('is not affected by the objects drawn before', async () => {
            const { activeCanvas, object } = await renderWithObject();
            const nextObject = new TestObject();
            const states = recordStates(nextObject);
            recordStates(object);

            activeCanvas.addCanvasObject(nextObject, 1);
            vi.advanceTimersToNextFrame();
            activeCanvas.redraw();
            vi.advanceTimersToNextFrame();

            expect(states).toEqual(Array(2).fill({ scale: 1, offset: 0, alpha: 1 }));
        });

        it('is enlarged in a saved image, while the viewport stays the same', async () => {
            stubOffscreenCanvas();
            const { activeCanvas, object } = await renderWithObject();
            const states = recordStates(object);

            await activeCanvas.saveAsImage({ scaleFactor: 3 });

            expect(states).toEqual([{ scale: 3, offset: 0, alpha: 1 }]);
            expect(object.drawObject).toHaveBeenCalledExactlyOnceWith(expect.anything(), activeCanvas.viewport());
        });
    });

    describe('on a screen of a high pixel ratio', () => {
        beforeEach(() => {
            vi.stubGlobal('devicePixelRatio', 1.5);
            vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 800, 600.5));
        });

        it('enlarges the canvas to whole pixels of the screen, but not the viewport', async () => {
            const { activeCanvas, canvas } = await renderWithObject();

            expect([canvas.width, canvas.height]).toEqual([1200, 901]);
            expect(activeCanvas.viewport().pxSize).toEqual({ width: 800, height: 600.5 });
        });

        it('scales the drawing of objects', async () => {
            const { activeCanvas, object } = await renderWithObject();
            let scale = 0;
            object.drawObject.mockImplementation((ctx) => (scale = ctx.getTransform().a));

            activeCanvas.redraw();
            vi.advanceTimersToNextFrame();

            expect(scale).toBe(1.5);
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

    describe('navigation', () => {
        const cursor: IVector = { x: 200, y: 450 };

        async function renderWithSize(): Promise<RenderedCanvas> {
            vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 800, 600));
            return renderWithObject();
        }

        function moveWheel(canvas: HTMLCanvasElement, deltaY: number): void {
            fireEvent.wheel(canvas, { deltaY, clientX: cursor.x, clientY: cursor.y });
        }

        function finishMotion(): void {
            vi.runAllTimers();
        }

        function advanceFrames(frameCount: number): void {
            for (let i = 0; i < frameCount; i++) {
                vi.advanceTimersToNextFrame();
            }
        }

        function expectPosition(actual: IVector, expected: IVector): void {
            expect(actual.x).toBeCloseTo(expected.x);
            expect(actual.y).toBeCloseTo(expected.y);
        }

        it.each([
            { direction: 'closer when the wheel moves up', deltaY: -100, expected: 1.105 },
            { direction: 'away when the wheel moves down', deltaY: 100, expected: 0.905 },
        ])('zooms $direction', async ({ deltaY, expected }) => {
            const { activeCanvas, canvas } = await renderWithSize();

            moveWheel(canvas, deltaY);
            finishMotion();

            expect(activeCanvas.viewport().zoom).toBeCloseTo(expected);
        });

        it('returns to the same view after the same wheel steps back', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            const position: IVector = { x: 3, y: -4 };
            activeCanvas.setViewport(2, position);

            [100, 100, 250, -250, -100, -100].forEach((deltaY) => {
                moveWheel(canvas, deltaY);
                vi.advanceTimersToNextFrame();
            });
            finishMotion();

            expect(activeCanvas.viewport().zoom).toBeCloseTo(2, 10);
            expectPosition(activeCanvas.viewport().position, position);
        });

        it.each([{ deltaY: -300 }, { deltaY: 300 }])(
            'keeps the point under the cursor in every frame when the wheel moves by $deltaY',
            async ({ deltaY }) => {
                const { activeCanvas, canvas } = await renderWithSize();
                const pointedPosition = activeCanvas.viewport().getWorldPosition(cursor);

                moveWheel(canvas, deltaY);

                while (vi.getTimerCount() > 0) {
                    vi.advanceTimersToNextFrame();
                    expectPosition(activeCanvas.viewport().getWorldPosition(cursor), pointedPosition);
                }
                expect(activeCanvas.viewport().zoom).toBeCloseTo(Math.exp(-deltaY / 1000));
            },
        );

        it.each([
            { limit: 'maximum', deltaY: -10_000, expected: 5 },
            { limit: 'minimum', deltaY: 10_000, expected: 0.5 },
        ])('stops the wheel zoom at the $limit', async ({ deltaY, expected }) => {
            const { activeCanvas, canvas } = await renderWithSize();
            activeCanvas.options.set({ minZoom: 0.5, maxZoom: 5 });

            moveWheel(canvas, deltaY);
            finishMotion();

            expect(activeCanvas.viewport().zoom).toBe(expected);
        });

        it('zooms gradually, drawing once per frame and only until the target is reached', async () => {
            const { activeCanvas, object, canvas } = await renderWithSize();
            const drawnZooms: number[] = [];
            object.drawObject.mockImplementation((_, viewport) => drawnZooms.push(viewport.zoom));
            const targetZoom = Math.exp(0.3);

            moveWheel(canvas, -300);
            let frameCount = 0;
            while (vi.getTimerCount() > 0) {
                vi.advanceTimersToNextFrame();
                frameCount++;
            }

            expect(frameCount).toBeGreaterThan(5);
            expect(drawnZooms).toHaveLength(frameCount);
            expect(drawnZooms).toEqual([...drawnZooms].sort((a, b) => a - b));
            expect(drawnZooms[0]).toBeLessThan(targetZoom);
            expect(activeCanvas.viewport().zoom).toBeCloseTo(targetZoom, 10);
        });

        it('adds wheel moves made during the animation to its target', async () => {
            const { activeCanvas, canvas } = await renderWithSize();

            for (let i = 0; i < 3; i++) {
                moveWheel(canvas, -100);
                vi.advanceTimersToNextFrame();
            }
            finishMotion();

            expect(activeCanvas.viewport().zoom).toBeCloseTo(Math.exp(0.3), 10);
        });

        it('starts softly and keeps its speed when the wheel moves again', async () => {
            const { activeCanvas, canvas } = await renderWithSize();

            function zoomChangeInNextFrame(): number {
                const previousZoom = activeCanvas.viewport().zoom;
                vi.advanceTimersToNextFrame();
                return activeCanvas.viewport().zoom / previousZoom;
            }
            moveWheel(canvas, -100);
            vi.advanceTimersToNextFrame();
            const firstChange = zoomChangeInNextFrame();
            const secondChange = zoomChangeInNextFrame();
            moveWheel(canvas, -100);
            const changeAfterNextMove = zoomChangeInNextFrame();

            expect(secondChange).toBeGreaterThan(firstChange);
            expect(changeAfterNextMove).toBeGreaterThan(secondChange);
        });

        it('zooms at the same pace regardless of the frame rate', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            let currentTime = 0;
            vi.spyOn(performance, 'now').mockImplementation(() => currentTime);

            function zoomAfterFrames(frameCount: number, frameDuration: number): number {
                activeCanvas.setViewport(1);
                moveWheel(canvas, -300);
                for (let i = 0; i < frameCount; i++) {
                    currentTime += frameDuration;
                    vi.advanceTimersToNextFrame();
                }
                return activeCanvas.viewport().zoom;
            }
            const zoomOnSlowScreen = zoomAfterFrames(6, 16);
            const zoomOnFastScreen = zoomAfterFrames(16, 6);

            expect(zoomOnSlowScreen).toBeGreaterThan(1);
            expect(zoomOnSlowScreen).toBeLessThan(Math.exp(0.3));
            expect(zoomOnFastScreen).toBeCloseTo(zoomOnSlowScreen, 10);
        });

        it('stops the animated zoom when the viewport is set', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            moveWheel(canvas, -300);
            vi.advanceTimersToNextFrame();

            activeCanvas.setViewport(2, { x: 3, y: -4 });
            const viewport = activeCanvas.viewport();
            finishMotion();

            expect(viewport.zoom).toBe(2);
            expect(activeCanvas.viewport()).toBe(viewport);
        });

        it('stops the animated zoom when the canvas is grabbed', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            moveWheel(canvas, -300);
            vi.advanceTimersToNextFrame();

            fireEvent.mouseDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            const viewport = activeCanvas.viewport();
            finishMotion();
            fireEvent.mouseUp(window);

            expect(activeCanvas.viewport()).toBe(viewport);
        });

        it('stops a zoom started while dragging when the drag goes on', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            fireEvent.mouseDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            moveWheel(canvas, -300);
            vi.advanceTimersToNextFrame();

            fireEvent.mouseMove(window, { clientX: cursor.x + 10, clientY: cursor.y });
            const viewport = activeCanvas.viewport();
            finishMotion();
            fireEvent.mouseUp(window);

            expect(activeCanvas.viewport()).toBe(viewport);
        });

        describe('pointing at an object', () => {
            class HitObject extends TestObject {
                public override readonly isHit = vi.fn(() => true);
                public override readonly onHover = vi.fn();
                public override readonly onLeave = vi.fn();
                public override readonly onClick = vi.fn();
            }

            it('gives a click to the topmost object hit and reports no click on the canvas', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                const [top, bottom] = [new HitObject(), new HitObject()];
                activeCanvas.addCanvasObject(top, 2);
                activeCanvas.addCanvasObject(bottom, 1);
                const onClicked = vi.fn();
                activeCanvas.clicked.subscribe(onClicked);

                fireEvent.mouseDown(canvas, { clientX: cursor.x, clientY: cursor.y });
                fireEvent.mouseUp(window);

                expect(top.onClick).toHaveBeenCalledOnce();
                expect(bottom.onClick).not.toHaveBeenCalled();
                expect(onClicked).not.toHaveBeenCalled();
            });

            it('draws the object above the others of its layer, but below those of a higher one', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                const [hovered, neighbor, higher] = [new HitObject(), new TestObject(), new TestObject()];
                const drawn: TestObject[] = [];
                [hovered, neighbor, higher].forEach((object) => {
                    object.drawObject.mockImplementation(() => drawn.push(object));
                });
                activeCanvas.addCanvasObject(hovered, 1);
                activeCanvas.addCanvasObject(neighbor, 1);
                activeCanvas.addCanvasObject(higher, 2);
                vi.advanceTimersToNextFrame();
                drawn.length = 0;

                fireEvent.mouseMove(canvas, { clientX: cursor.x, clientY: cursor.y });
                vi.advanceTimersToNextFrame();

                expect(drawn).toEqual([neighbor, hovered, higher]);
            });

            it('passes over a hidden object', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                activeCanvas.addCanvasObject(object, 0);
                object.setVisibility(false);

                fireEvent.mouseMove(canvas, { clientX: cursor.x, clientY: cursor.y });

                expect(object.onHover).not.toHaveBeenCalled();
            });

            it('passes over an object too small to react', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                const [small, large] = [new HitObject(), new HitObject()];
                small.isTooSmallToReact = (): boolean => true;
                activeCanvas.addCanvasObject(small, 2);
                activeCanvas.addCanvasObject(large, 1);

                fireEvent.mouseMove(canvas, { clientX: cursor.x, clientY: cursor.y });

                expect(small.onHover).not.toHaveBeenCalled();
                expect(large.onHover).toHaveBeenCalledOnce();
            });

            it('leaves an object that gets too small when the view changes under a still pointer', async () => {
                const { fixture, activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                object.isTooSmallToReact = (viewport): boolean => viewport.zoom < 1;
                activeCanvas.addCanvasObject(object, 0);
                fireEvent.mouseMove(canvas, { clientX: cursor.x, clientY: cursor.y });

                activeCanvas.setViewport(0.5);
                await fixture.whenStable();

                expect(object.onLeave).toHaveBeenCalledOnce();
            });

            it('points at no object when the view changes after the pointer left the canvas', async () => {
                const { fixture, activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                activeCanvas.addCanvasObject(object, 0);
                fireEvent.mouseMove(canvas, { clientX: cursor.x, clientY: cursor.y });
                fireEvent.mouseLeave(canvas);
                object.onHover.mockClear();

                activeCanvas.setViewport(2);
                await fixture.whenStable();

                expect(object.onHover).not.toHaveBeenCalled();
            });

            it.each<{ way: string; leave: (canvas: HTMLCanvasElement, object: HitObject) => void }>([
                {
                    way: 'moves off it',
                    leave: (canvas, object) => {
                        object.isHit.mockReturnValue(false);
                        fireEvent.mouseMove(canvas);
                    },
                },
                { way: 'leaves the canvas', leave: (canvas) => fireEvent.mouseLeave(canvas) },
            ])('shows a pointer over the object until the pointer $way', async ({ leave }) => {
                const { fixture, activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                activeCanvas.addCanvasObject(object, 0);

                fireEvent.mouseMove(canvas, { clientX: cursor.x, clientY: cursor.y });
                await fixture.whenStable();
                expect(object.onHover).toHaveBeenCalledOnce();
                expect(canvas.style.cursor).toBe('pointer');

                leave(canvas, object);
                await fixture.whenStable();
                expect(object.onLeave).toHaveBeenCalledOnce();
                expect(canvas.style.cursor).toBe('grab');
            });

            describe('dragging', () => {
                class DraggedObject extends TestObject {
                    public override readonly isHit = vi.fn(() => true);
                    public override readonly onDrag = vi.fn();
                }

                function drag(canvas: HTMLCanvasElement, button: number = 0): void {
                    fireEvent.mouseDown(canvas, { button, clientX: cursor.x, clientY: cursor.y });
                    fireEvent.mouseMove(window, { clientX: cursor.x + 30, clientY: cursor.y - 10 });
                    fireEvent.mouseUp(window, { button });
                }

                it('gives the drag in world units to the object it started on and leaves the view', async () => {
                    const { activeCanvas, canvas } = await renderWithSize();
                    const object = new DraggedObject();
                    activeCanvas.addCanvasObject(object, 0);
                    const viewport = activeCanvas.viewport();

                    drag(canvas);

                    expect(object.onDrag).toHaveBeenCalledExactlyOnceWith(viewport.getWorldMovement({ x: 30, y: -10 }));
                    expect(activeCanvas.viewport()).toBe(viewport);
                });

                it('moves the view with the middle button also over the object', async () => {
                    const { activeCanvas, canvas } = await renderWithSize();
                    const object = new DraggedObject();
                    activeCanvas.addCanvasObject(object, 0);
                    const viewport = activeCanvas.viewport();

                    drag(canvas, 1);

                    expect(object.onDrag).not.toHaveBeenCalled();
                    expect(activeCanvas.viewport()).not.toBe(viewport);
                });

                it('moves the view when the object under the pointer cannot be dragged', async () => {
                    const { activeCanvas, canvas } = await renderWithSize();
                    activeCanvas.addCanvasObject(new HitObject(), 0);
                    const viewport = activeCanvas.viewport();

                    drag(canvas);

                    expect(activeCanvas.viewport()).not.toBe(viewport);
                });
            });

            it('keeps the usual cursor over an object that cannot be clicked', async () => {
                class HoveredObject extends TestObject {
                    public override readonly isHit = vi.fn(() => true);
                    public override readonly onHover = vi.fn();
                }
                const { fixture, activeCanvas, canvas } = await renderWithSize();
                const object = new HoveredObject();
                activeCanvas.addCanvasObject(object, 0);

                fireEvent.mouseMove(canvas, { clientX: cursor.x, clientY: cursor.y });
                await fixture.whenStable();

                expect(object.onHover).toHaveBeenCalledOnce();
                expect(canvas.style.cursor).toBe('grab');
            });
        });

        it('finishes the animated zoom after a resize', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            moveWheel(canvas, -300);
            vi.advanceTimersToNextFrame();

            triggerResize();
            finishMotion();

            expect(activeCanvas.viewport().zoom).toBeCloseTo(Math.exp(0.3), 10);
        });

        it('draws no more when destroyed during the animation', async () => {
            const { fixture, object, canvas } = await renderWithSize();
            moveWheel(canvas, -300);
            vi.advanceTimersToNextFrame();
            object.drawObject.mockClear();

            fixture.destroy();
            finishMotion();

            expect(object.drawObject).not.toHaveBeenCalled();
        });

        it('zooms at once when reduced motion is preferred', async () => {
            stubReducedMotion(true);
            const { activeCanvas, object, canvas } = await renderWithSize();

            moveWheel(canvas, -300);
            const { zoom } = activeCanvas.viewport();
            finishMotion();

            expect(zoom).toBeCloseTo(Math.exp(0.3), 10);
            expect(object.drawObject).toHaveBeenCalledOnce();
        });

        it.each([{ zoom: 0.5 }, { zoom: 1 }, { zoom: 4 }])(
            'keeps the grabbed point under the cursor when panning at zoom $zoom',
            async ({ zoom }) => {
                const { activeCanvas, canvas } = await renderWithSize();
                activeCanvas.setViewport(zoom);
                const grabbedPosition = activeCanvas.viewport().getWorldPosition(cursor);

                fireEvent.mouseDown(canvas, { clientX: cursor.x, clientY: cursor.y });
                fireEvent.mouseMove(window, { clientX: cursor.x + 10, clientY: cursor.y + 5 });
                fireEvent.mouseMove(window, { clientX: cursor.x + 30, clientY: cursor.y - 20 });
                fireEvent.mouseUp(window);

                expectPosition(activeCanvas.viewport().getWorldPosition({ x: cursor.x + 30, y: cursor.y - 20 }), grabbedPosition);
            },
        );

        describe('showing an area', () => {
            const area = new Bounds(90, -31, 100, -29);
            const areaCenter: IVector = { x: 95, y: -30 };
            const areaZoom = 800 / ((11 * 96) / 2.54);

            function expectAreaShown({ position, zoom }: Viewport): void {
                expectPosition(position, areaCenter);
                expect(zoom).toBeCloseTo(areaZoom, 6);
            }

            it('travels gradually, drawing once per frame and only until the whole area is in view', async () => {
                const { activeCanvas, object } = await renderWithSize();

                activeCanvas.showArea(area);
                let frameCount = 0;
                while (vi.getTimerCount() > 0) {
                    vi.advanceTimersToNextFrame();
                    frameCount++;
                }

                expect(frameCount).toBeGreaterThan(10);
                expect(object.drawObject).toHaveBeenCalledTimes(frameCount);
                expectAreaShown(activeCanvas.viewport());
            });

            it('comes closer to the area in every frame, straight and without passing it', async () => {
                const { activeCanvas, object } = await renderWithSize();
                const drawnViewports: Viewport[] = [];
                object.drawObject.mockImplementation((_, viewport) => drawnViewports.push(viewport));

                activeCanvas.showArea(area);
                finishMotion();

                const zooms = drawnViewports.map(({ zoom }) => zoom);
                const xs = drawnViewports.map(({ position }) => position.x);
                expect(zooms).toEqual([...zooms].sort((a, b) => a - b));
                expect(xs).toEqual([...xs].sort((a, b) => a - b));
                drawnViewports.forEach(({ position }) => {
                    expect(position.y).toBeCloseTo((position.x * areaCenter.y) / areaCenter.x);
                });
            });

            it('travels at the same pace regardless of the frame rate', async () => {
                const { activeCanvas } = await renderWithSize();
                let currentTime = 0;
                vi.spyOn(performance, 'now').mockImplementation(() => currentTime);

                function travelForFrames(frameCount: number, frameDuration: number): Viewport {
                    activeCanvas.setViewport(1, { x: 0, y: 0 });
                    activeCanvas.showArea(area);
                    for (let i = 0; i < frameCount; i++) {
                        currentTime += frameDuration;
                        vi.advanceTimersToNextFrame();
                    }
                    return activeCanvas.viewport();
                }
                const viewOnSlowScreen = travelForFrames(12, 16);
                const viewOnFastScreen = travelForFrames(32, 6);

                expect(viewOnSlowScreen.zoom).toBeGreaterThan(1);
                expect(viewOnSlowScreen.zoom).toBeLessThan(areaZoom);
                expect(viewOnFastScreen.zoom).toBeCloseTo(viewOnSlowScreen.zoom, 10);
                expectPosition(viewOnFastScreen.position, viewOnSlowScreen.position);
            });

            it('shows the area at once on demand', async () => {
                const { activeCanvas, object } = await renderWithSize();

                activeCanvas.showArea(area, 'instant');
                const viewport = activeCanvas.viewport();
                finishMotion();

                expectAreaShown(viewport);
                expect(object.drawObject).toHaveBeenCalledOnce();
            });

            it('shows the area at once when reduced motion is preferred', async () => {
                stubReducedMotion(true);
                const { activeCanvas } = await renderWithSize();

                activeCanvas.showArea(area);

                expectAreaShown(activeCanvas.viewport());
            });

            it.each([
                { limit: 'maximum', shownArea: new Bounds(-0.001, -0.001, 0.001, 0.001), expected: 5 },
                { limit: 'minimum', shownArea: new Bounds(-1000, -1000, 1000, 1000), expected: 0.5 },
            ])('stops at the $limit zoom', async ({ shownArea, expected }) => {
                const { activeCanvas } = await renderWithSize();
                activeCanvas.options.set({ minZoom: 0.5, maxZoom: 5 });

                activeCanvas.showArea(shownArea);
                finishMotion();

                expect(activeCanvas.viewport().zoom).toBe(expected);
            });

            it('centers a single point at the current zoom', async () => {
                const { activeCanvas } = await renderWithSize();
                activeCanvas.setViewport(3);

                activeCanvas.showArea(new Bounds(5, 6, 5, 6));
                finishMotion();

                expect(activeCanvas.viewport().zoom).toBe(3);
                expectPosition(activeCanvas.viewport().position, { x: 5, y: 6 });
            });

            it.each([
                { kind: 'an empty', shownArea: Bounds.ofPoints([]) },
                { kind: 'an unlimited', shownArea: Bounds.unlimited },
            ])('leaves the view as it is for $kind area', async ({ shownArea }) => {
                const { activeCanvas } = await renderWithSize();
                const viewport = activeCanvas.viewport();

                activeCanvas.showArea(shownArea);

                expect(vi.getTimerCount()).toBe(0);
                expect(activeCanvas.viewport()).toBe(viewport);
            });

            it('leaves the view as it is when the canvas has no size', async () => {
                const { activeCanvas } = await renderWithObject();
                const viewport = activeCanvas.viewport();

                activeCanvas.showArea(area);

                expect(vi.getTimerCount()).toBe(0);
                expect(activeCanvas.viewport()).toBe(viewport);
            });

            it('requests no frame when the area is already shown', async () => {
                const { activeCanvas } = await renderWithSize();
                activeCanvas.showArea(area);
                finishMotion();

                activeCanvas.showArea(area);

                expect(vi.getTimerCount()).toBe(0);
            });

            it('turns to another area from the current view', async () => {
                const { activeCanvas } = await renderWithSize();
                activeCanvas.showArea(new Bounds(-100, 0, -80, 20));
                advanceFrames(10);
                const viewBefore = activeCanvas.viewport();

                activeCanvas.showArea(area);
                const viewAfter = activeCanvas.viewport();
                finishMotion();

                expect(viewAfter).toBe(viewBefore);
                expectAreaShown(activeCanvas.viewport());
            });

            it('reaches the area after a resize on the way', async () => {
                const { activeCanvas } = await renderWithSize();
                activeCanvas.showArea(area);
                advanceFrames(10);

                triggerResize();
                finishMotion();

                expectAreaShown(activeCanvas.viewport());
            });

            it('stops travelling when the wheel moves and zooms from the current view', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                activeCanvas.showArea(area);
                advanceFrames(10);
                const { zoom } = activeCanvas.viewport();
                const pointedPosition = activeCanvas.viewport().getWorldPosition(cursor);

                moveWheel(canvas, -300);
                finishMotion();

                expect(activeCanvas.viewport().zoom).toBeCloseTo(zoom * Math.exp(0.3), 10);
                expectPosition(activeCanvas.viewport().getWorldPosition(cursor), pointedPosition);
            });

            it('stops the wheel zoom when it starts', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                moveWheel(canvas, -300);
                vi.advanceTimersToNextFrame();

                activeCanvas.showArea(area);
                finishMotion();

                expectAreaShown(activeCanvas.viewport());
            });

            it.each<{ change: string; interrupt: (rendered: RenderedCanvas) => void }>([
                { change: 'the canvas is grabbed', interrupt: ({ canvas }) => fireEvent.mouseDown(canvas) },
                { change: 'the viewport is set', interrupt: ({ activeCanvas }) => activeCanvas.setViewport(2) },
            ])('stops travelling when $change', async ({ interrupt }) => {
                const rendered = await renderWithSize();
                rendered.activeCanvas.showArea(area);
                advanceFrames(10);

                interrupt(rendered);
                const viewport = rendered.activeCanvas.viewport();
                finishMotion();
                fireEvent.mouseUp(window);

                expect(rendered.activeCanvas.viewport()).toBe(viewport);
            });

            it('draws no more when destroyed on the way', async () => {
                const { fixture, activeCanvas, object } = await renderWithSize();
                activeCanvas.showArea(area);
                advanceFrames(10);
                object.drawObject.mockClear();

                fixture.destroy();

                expect(vi.getTimerCount()).toBe(0);
                expect(object.drawObject).not.toHaveBeenCalled();
            });
        });

        it.each([
            { button: 'left', code: 0 },
            { button: 'middle', code: 1 },
        ])('pans with the $button button and reports no click', async ({ code }) => {
            const { activeCanvas, canvas } = await renderWithSize();
            const onClicked = vi.fn();
            activeCanvas.clicked.subscribe(onClicked);
            const grabbedPosition = activeCanvas.viewport().getWorldPosition(cursor);

            fireEvent.mouseDown(canvas, { button: code, clientX: cursor.x, clientY: cursor.y });
            fireEvent.mouseMove(window, { clientX: cursor.x + 30, clientY: cursor.y });
            fireEvent.mouseUp(window, { button: code });

            expectPosition(activeCanvas.viewport().getWorldPosition({ x: cursor.x + 30, y: cursor.y }), grabbedPosition);
            expect(onClicked).not.toHaveBeenCalled();
        });

        it('stops panning when the button is released', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            fireEvent.mouseDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            fireEvent.mouseMove(window, { clientX: cursor.x + 30, clientY: cursor.y });
            fireEvent.mouseUp(window);
            const viewport = activeCanvas.viewport();

            fireEvent.mouseMove(window, { clientX: cursor.x + 60, clientY: cursor.y });

            expect(activeCanvas.viewport()).toBe(viewport);
        });

        it('reports a click at the pressed point on release, ignoring a slight movement', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            const onClicked = vi.fn();
            activeCanvas.clicked.subscribe(onClicked);
            const viewport = activeCanvas.viewport();

            fireEvent.mouseDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            fireEvent.mouseMove(window, { clientX: cursor.x + 2, clientY: cursor.y + 2 });
            expect(onClicked).not.toHaveBeenCalled();
            fireEvent.mouseUp(window);

            expect(onClicked).toHaveBeenCalledExactlyOnceWith(viewport.getWorldPosition(cursor));
            expect(activeCanvas.viewport()).toBe(viewport);
        });

        it('reports no click after a drag that returns to its start', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            const onClicked = vi.fn();
            activeCanvas.clicked.subscribe(onClicked);

            fireEvent.mouseDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            fireEvent.mouseMove(window, { clientX: cursor.x + 30, clientY: cursor.y });
            fireEvent.mouseMove(window, { clientX: cursor.x, clientY: cursor.y });
            fireEvent.mouseUp(window);

            expect(onClicked).not.toHaveBeenCalled();
        });

        it.each([
            { button: 'middle', code: 1 },
            { button: 'right', code: 2 },
        ])('reports no click of the $button button', async ({ code }) => {
            const { activeCanvas, canvas } = await renderWithSize();
            const onClicked = vi.fn();
            activeCanvas.clicked.subscribe(onClicked);

            fireEvent.mouseDown(canvas, { button: code, clientX: cursor.x, clientY: cursor.y });
            fireEvent.mouseUp(window, { button: code });

            expect(onClicked).not.toHaveBeenCalled();
        });

        it.each([
            { state: 'clickable', isClickable: true, idleCursor: 'crosshair' },
            { state: 'not clickable', isClickable: false, idleCursor: 'grab' },
        ])('shows by the cursor that the canvas is $state or being dragged', async ({ isClickable, idleCursor }) => {
            const { fixture, activeCanvas, canvas } = await renderWithSize();
            activeCanvas.options.set({ isClickable });
            await fixture.whenStable();
            expect(canvas.style.cursor).toBe(idleCursor);

            fireEvent.mouseDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            fireEvent.mouseMove(window, { clientX: cursor.x + 30, clientY: cursor.y });
            await fixture.whenStable();
            expect(canvas.style.cursor).toBe('grabbing');

            fireEvent.mouseUp(window);
            await fixture.whenStable();
            expect(canvas.style.cursor).toBe(idleCursor);
        });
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
