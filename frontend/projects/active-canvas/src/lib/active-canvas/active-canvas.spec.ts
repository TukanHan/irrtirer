import { Component, input, inputBinding } from '@angular/core';
import { ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { fireEvent, render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, Mock, vi } from 'vitest';
import { Bounds } from '../geometry/bounds';
import { Vector } from '../geometry/vector';
import { CanvasObject, ObjectHtml } from '../objects/base/canvas-object';
import { CanvasRenderingContext } from '../objects/base/canvas-rendering-context';
import { Viewport } from '../viewport/viewport';
import { ActiveCanvas } from './active-canvas';

class TestObject extends CanvasObject {
    public readonly drawObject = vi.fn<(ctx: CanvasRenderingContext, viewport: Viewport) => void>();
}

@Component({ selector: 'ac-test-label', template: `{{ text() }}` })
class TestLabel {
    public readonly text = input.required<string>();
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
        vi.stubGlobal('matchMedia', () => ({ matches: false }));
        vi.spyOn(HTMLCanvasElement.prototype, 'setPointerCapture').mockReturnValue();
        vi.stubGlobal(
            'ResizeObserver',
            class {
                public readonly observe = vi.fn();
                public readonly disconnect = vi.fn();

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

        it('are skipped in a saved image', async () => {
            stubOffscreenCanvas();
            const { activeCanvas, object } = await renderWithBounds(boundsOutsideView);

            await activeCanvas.saveAsImage();

            expect(object.drawObject).not.toHaveBeenCalled();
        });
    });

    describe('HTML of an object', () => {
        const bounds = new Bounds(-1, -1, 1, 1);

        function createLabel(text: string): ObjectHtml {
            return { component: TestLabel, bindings: [inputBinding('text', () => text)] };
        }

        async function renderWithHtml(): Promise<RenderedCanvas> {
            vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 800, 600));
            const rendered = await renderWithObject();
            vi.spyOn(rendered.object, 'getBounds').mockReturnValue(bounds);

            rendered.object.createHtml = () => createLabel('Lorem ipsum');
            rendered.activeCanvas.redraw();
            vi.advanceTimersToNextFrame();

            return rendered;
        }

        function getStackOrder(text: string): number {
            return Number(screen.getByText(text).style.zIndex);
        }

        function expectHtmlToCoverObject({ activeCanvas }: RenderedCanvas): void {
            const { x, y, width, height } = activeCanvas.viewport().getViewportRect(bounds.toRect());
            const { transform, width: boxWidth, height: boxHeight } = screen.getByText('Lorem ipsum').style;
            const [boxX, boxY, scaleX, scaleY = scaleX] = transform.match(/-?[\d.]+/g)!.map(Number);

            expect(boxX).toBeCloseTo(x);
            expect(boxY).toBeCloseTo(y);
            expect(parseFloat(boxWidth) * scaleX).toBeCloseTo(width);
            expect(parseFloat(boxHeight) * scaleY).toBeCloseTo(height);
        }

        it('covers the object also after the view changes', async () => {
            const rendered = await renderWithHtml();
            expectHtmlToCoverObject(rendered);

            rendered.activeCanvas.setViewport(2, new Vector(1.01, 2.02));
            vi.advanceTimersToNextFrame();

            expectHtmlToCoverObject(rendered);
        });

        it('is stacked in the order of the objects also after the order changes', async () => {
            const { activeCanvas, object } = await renderWithHtml();
            const nextObject = new TestObject();
            nextObject.createHtml = () => createLabel('Dolor sit');
            vi.spyOn(nextObject, 'getBounds').mockReturnValue(bounds);

            activeCanvas.addCanvasObject(nextObject, 0);
            vi.advanceTimersToNextFrame();
            expect(getStackOrder('Dolor sit')).toBeGreaterThan(getStackOrder('Lorem ipsum'));

            activeCanvas.addCanvasObject(object, 0);
            vi.advanceTimersToNextFrame();
            expect(getStackOrder('Lorem ipsum')).toBeGreaterThan(getStackOrder('Dolor sit'));
        });

        it.each<{ change: string; apply: (rendered: RenderedCanvas) => void }>([
            {
                change: 'no longer showing it',
                apply: ({ activeCanvas, object }) => {
                    vi.spyOn(object, 'isHtmlShown').mockReturnValue(false);
                    activeCanvas.redraw();
                },
            },
            { change: 'removed', apply: ({ object }) => object.removeObject() },
            { change: 'hidden', apply: ({ object }) => object.setVisibility(false) },
            { change: 'outside the view', apply: ({ activeCanvas }) => activeCanvas.setViewport(1, new Vector(1000, 0)) },
        ])('disappears when the object is $change', async ({ apply }) => {
            const rendered = await renderWithHtml();

            apply(rendered);
            vi.advanceTimersToNextFrame();

            expect(screen.queryByText('Lorem ipsum')).toBeNull();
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

    describe('navigation', () => {
        const cursor: Vector = { x: 200, y: 450 };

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

        function expectPosition(actual: Vector, expected: Vector): void {
            expect(actual.x).toBeCloseTo(expected.x);
            expect(actual.y).toBeCloseTo(expected.y);
        }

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
            { gesture: 'spreading fingers on a touchpad', deltaY: -5, expectedZoom: Math.exp(0.05) },
            { gesture: 'pinching fingers on a touchpad', deltaY: 5, expectedZoom: Math.exp(-0.05) },
            { gesture: 'the wheel with Ctrl, as much as without it', deltaY: -100, expectedZoom: Math.exp(0.1) },
        ])('zooms by $gesture', async ({ deltaY, expectedZoom }) => {
            const { activeCanvas, canvas } = await renderWithSize();

            fireEvent.wheel(canvas, { deltaY, ctrlKey: true, clientX: cursor.x, clientY: cursor.y });
            finishMotion();

            expect(activeCanvas.viewport().zoom).toBeCloseTo(expectedZoom, 10);
        });

        it('no longer follows the mouse after being destroyed', async () => {
            const { fixture, activeCanvas, canvas } = await renderWithSize();
            fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            const viewport = activeCanvas.viewport();

            fixture.destroy();
            fireEvent.pointerMove(canvas, { clientX: cursor.x + 30, clientY: cursor.y });

            expect(activeCanvas.viewport()).toBe(viewport);
        });

        it('captures the pressed pointer to follow it outside the canvas', async () => {
            const { canvas } = await renderWithSize();

            fireEvent.pointerDown(canvas, { pointerId: 7 });

            expect(canvas.setPointerCapture).toHaveBeenCalledExactlyOnceWith(7);
        });

        it('ends the drag without a click when the system takes the pointer over', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            const onClicked = vi.fn();
            activeCanvas.clicked.subscribe(onClicked);
            fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });

            fireEvent.pointerCancel(canvas);
            const viewport = activeCanvas.viewport();
            fireEvent.pointerMove(canvas, { clientX: cursor.x + 30, clientY: cursor.y });

            expect(activeCanvas.viewport()).toBe(viewport);
            expect(onClicked).not.toHaveBeenCalled();
        });

        it.each([
            { button: 'left', code: 0 },
            { button: 'middle', code: 1 },
        ])('keeps its focus when pressed with the $button button', async ({ code }) => {
            const { canvas } = await renderWithSize();
            screen.getByRole('application').focus();

            const isDefaultKept = fireEvent.mouseDown(canvas, { button: code });

            expect(document.activeElement).toBe(screen.getByRole('application'));
            expect(isDefaultKept).toBe(false);
        });

        it('takes no focus and releases the one of another element when pressed', async () => {
            const { canvas } = await renderWithSize();
            const button = document.body.appendChild(document.createElement('button'));
            button.focus();

            fireEvent.mouseDown(canvas);

            expect(document.activeElement).toBe(document.body);
            button.remove();
        });

        it('keeps the zoom within the limits given in the options', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            activeCanvas.options.set({ maxZoom: 5 });

            moveWheel(canvas, -10_000);
            finishMotion();

            expect(activeCanvas.viewport().zoom).toBe(5);
        });

        it('stops the animated zoom when the canvas is grabbed', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            moveWheel(canvas, -300);
            vi.advanceTimersToNextFrame();

            fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            const viewport = activeCanvas.viewport();
            finishMotion();
            fireEvent.pointerUp(canvas);

            expect(activeCanvas.viewport()).toBe(viewport);
        });

        describe('with the keyboard', () => {
            it.each([
                { key: '+', zoomDirection: 1 },
                { key: '=', zoomDirection: 1 },
                { key: '-', zoomDirection: -1 },
            ])('zooms around the center of the focused canvas while $key is held', async ({ key, zoomDirection }) => {
                const user = userEvent.setup();
                const { activeCanvas } = await renderWithSize();
                const { position } = activeCanvas.viewport();

                await user.tab();
                await user.keyboard(`{${key}>}`);
                vi.advanceTimersByTime(200);

                expect(Math.sign(Math.log(activeCanvas.viewport().zoom))).toBe(zoomDirection);
                expectPosition(activeCanvas.viewport().position, position);
            });

            it('stops zooming when Shift is released before the plus key', async () => {
                const { activeCanvas } = await renderWithSize();
                const host = screen.getByRole('application');

                fireEvent.keyDown(host, { key: '+', code: 'Equal' });
                vi.advanceTimersByTime(200);
                fireEvent.keyUp(host, { key: '=', code: 'Equal' });
                finishMotion();

                expect(activeCanvas.viewport().zoom).toBeGreaterThan(1);
            });

            it.each([
                { keys: ['ArrowLeft'], x: -1, y: 0 },
                { keys: ['ArrowRight'], x: 1, y: 0 },
                { keys: ['ArrowUp'], x: 0, y: -1 },
                { keys: ['ArrowDown'], x: 0, y: 1 },
                { keys: ['ArrowUp', 'ArrowLeft'], x: -1, y: -1 },
                { keys: ['ArrowLeft', 'ArrowRight'], x: 0, y: 0 },
            ])('moves the view in the direction ($x, $y) while $keys are held', async ({ keys, x, y }) => {
                const user = userEvent.setup();
                const { activeCanvas } = await renderWithSize();

                await user.tab();
                await user.keyboard(keys.map((key) => `{${key}>}`).join(''));
                vi.advanceTimersByTime(200);

                const { position } = activeCanvas.viewport();
                expect([Math.sign(position.x), Math.sign(position.y)]).toEqual([x, y]);
            });

            it('keeps moving towards the arrow still held after another is released', async () => {
                const user = userEvent.setup();
                const { activeCanvas } = await renderWithSize();
                await user.tab();
                await user.keyboard('{ArrowUp>}{ArrowLeft>}');
                vi.advanceTimersByTime(200);

                await user.keyboard('{/ArrowUp}');
                vi.advanceTimersByTime(1000);
                const { position } = activeCanvas.viewport();
                vi.advanceTimersByTime(200);

                expect(activeCanvas.viewport().position.x).toBeLessThan(position.x);
                expect(activeCanvas.viewport().position.y).toBeCloseTo(position.y);
            });

            it('moves by the same distance on the screen at any zoom', async () => {
                const user = userEvent.setup();
                const { activeCanvas } = await renderWithSize();
                await user.tab();

                async function getMovementInPx(zoom: number): Promise<number> {
                    activeCanvas.setViewport(zoom, Vector.zero);
                    await user.keyboard('{ArrowRight>}');
                    vi.advanceTimersByTime(160);
                    await user.keyboard('{/ArrowRight}');
                    finishMotion();

                    return activeCanvas.viewport().getViewportLength(activeCanvas.viewport().position.x);
                }

                const movement = await getMovementInPx(1);

                expect(movement).toBeGreaterThan(0);
                expect(await getMovementInPx(5)).toBeCloseTo(movement);
            });

            it('goes on moving while the wheel zooms', async () => {
                const user = userEvent.setup();
                const { activeCanvas, canvas } = await renderWithSize();
                await user.tab();

                await user.keyboard('{ArrowDown>}');
                fireEvent.wheel(canvas, { deltaY: -300, clientX: 400, clientY: 300 });
                vi.advanceTimersByTime(1000);

                expect(activeCanvas.viewport().zoom).toBeCloseTo(Math.exp(0.3));
                expect(activeCanvas.viewport().position.y).toBeGreaterThan(0);
            });

            it('gives way to showing an area', async () => {
                const user = userEvent.setup();
                const { activeCanvas } = await renderWithSize();
                await user.tab();
                await user.keyboard('{ArrowLeft>}');
                vi.advanceTimersByTime(200);

                activeCanvas.showArea(new Bounds(90, -31, 100, -29));
                finishMotion();

                expectPosition(activeCanvas.viewport().position, { x: 95, y: -30 });
            });

            it('steers the view after focus is requested in code', async () => {
                const user = userEvent.setup();
                const { activeCanvas } = await renderWithSize();
                const { zoom } = activeCanvas.viewport();

                activeCanvas.focus();
                await user.keyboard('{+>}');
                vi.advanceTimersByTime(200);

                expect(activeCanvas.viewport().zoom).toBeGreaterThan(zoom);
            });

            it('stops moving when the canvas loses focus with an arrow held', async () => {
                const user = userEvent.setup();
                const { activeCanvas } = await renderWithSize();
                await user.tab();
                await user.keyboard('{ArrowLeft>}');
                vi.advanceTimersByTime(200);

                screen.getByRole('application').blur();
                finishMotion();
                const viewport = activeCanvas.viewport();
                vi.advanceTimersByTime(200);

                expect(activeCanvas.viewport()).toBe(viewport);
            });

            it('ignores the keys when the canvas has no focus', async () => {
                const user = userEvent.setup();
                const { activeCanvas } = await renderWithSize();
                const viewport = activeCanvas.viewport();

                await user.keyboard('{+>}');
                vi.advanceTimersByTime(200);

                expect(activeCanvas.viewport()).toBe(viewport);
            });

            it('leaves the zoom of the page to the browser', async () => {
                const user = userEvent.setup();
                const { activeCanvas } = await renderWithSize();
                const viewport = activeCanvas.viewport();

                await user.tab();
                await user.keyboard('{Control>}{+>}');
                vi.advanceTimersByTime(200);

                expect(activeCanvas.viewport()).toBe(viewport);
            });

            it('forgets the held arrows when the canvas is grabbed', async () => {
                const user = userEvent.setup();
                const { activeCanvas, canvas } = await renderWithSize();
                await user.tab();
                await user.keyboard('{ArrowUp>}{ArrowLeft>}');
                vi.advanceTimersByTime(200);

                fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
                const viewport = activeCanvas.viewport();
                await user.keyboard('{/ArrowUp}');
                vi.advanceTimersByTime(200);

                expect(activeCanvas.viewport().position).toEqual(viewport.position);
            });

            it('ignores the keys while a mouse button is pressed', async () => {
                const user = userEvent.setup();
                const { activeCanvas, canvas } = await renderWithSize();
                const viewport = activeCanvas.viewport();
                screen.getByRole('application').focus();

                fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
                await user.keyboard('{+>}');
                vi.advanceTimersByTime(200);
                fireEvent.pointerUp(canvas);

                expect(activeCanvas.viewport()).toBe(viewport);
            });
        });

        describe('pointing at an object', () => {
            class HitObject extends TestObject {
                public override readonly isHit = vi.fn(() => true);
                public override readonly onHover = vi.fn();
                public override readonly onLeave = vi.fn();
                public override readonly onPress = vi.fn();
                public override readonly onRelease = vi.fn();
                public override readonly onClick = vi.fn();
            }

            it('gives a click to the topmost object hit and reports no click on the canvas', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                const [top, bottom] = [new HitObject(), new HitObject()];
                activeCanvas.addCanvasObject(top, 2);
                activeCanvas.addCanvasObject(bottom, 1);
                const onClicked = vi.fn();
                activeCanvas.clicked.subscribe(onClicked);

                fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
                fireEvent.pointerUp(canvas);

                expect(top.onClick).toHaveBeenCalledOnce();
                expect(bottom.onClick).not.toHaveBeenCalled();
                expect(onClicked).not.toHaveBeenCalled();
            });

            it.each<{ end: string; finish: (canvas: HTMLCanvasElement) => void }>([
                { end: 'released', finish: (canvas) => fireEvent.pointerUp(canvas) },
                {
                    end: 'released after a drag',
                    finish: (canvas) => {
                        fireEvent.pointerMove(canvas, { clientX: cursor.x + 30, clientY: cursor.y });
                        fireEvent.pointerUp(canvas);
                    },
                },
                { end: 'taken over by the system', finish: (canvas) => fireEvent.pointerCancel(canvas) },
            ])('tells the object it is pressed until the pointer is $end', async ({ finish }) => {
                const { activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                activeCanvas.addCanvasObject(object, 0);

                fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
                expect(object.onPress).toHaveBeenCalledOnce();
                expect(object.onRelease).not.toHaveBeenCalled();
                finish(canvas);

                expect(object.onRelease).toHaveBeenCalledOnce();
            });

            it('does not press the object with the middle button', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                activeCanvas.addCanvasObject(object, 0);

                fireEvent.pointerDown(canvas, { button: 1, clientX: cursor.x, clientY: cursor.y });
                fireEvent.pointerUp(canvas, { button: 1 });

                expect(object.onPress).not.toHaveBeenCalled();
                expect(object.onRelease).not.toHaveBeenCalled();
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

                fireEvent.pointerMove(canvas, { clientX: cursor.x, clientY: cursor.y });
                vi.advanceTimersToNextFrame();

                expect(drawn).toEqual([neighbor, hovered, higher]);
            });

            it('passes over a hidden object', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                activeCanvas.addCanvasObject(object, 0);
                object.setVisibility(false);

                fireEvent.pointerMove(canvas, { clientX: cursor.x, clientY: cursor.y });

                expect(object.onHover).not.toHaveBeenCalled();
            });

            it('passes over an object too small for details', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                const [small, large] = [new HitObject(), new HitObject()];
                small.isTooSmallForDetails = (): boolean => true;
                activeCanvas.addCanvasObject(small, 2);
                activeCanvas.addCanvasObject(large, 1);

                fireEvent.pointerMove(canvas, { clientX: cursor.x, clientY: cursor.y });

                expect(small.onHover).not.toHaveBeenCalled();
                expect(large.onHover).toHaveBeenCalledOnce();
            });

            it('leaves an object that gets too small when the view changes under a still pointer', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                object.isTooSmallForDetails = (viewport): boolean => viewport.zoom < 1;
                activeCanvas.addCanvasObject(object, 0);
                fireEvent.pointerMove(canvas, { clientX: cursor.x, clientY: cursor.y });

                activeCanvas.setViewport(0.5);
                vi.advanceTimersToNextFrame();

                expect(object.onLeave).toHaveBeenCalledOnce();
            });

            it('points at an object added under a still pointer', async () => {
                const { fixture, activeCanvas, canvas } = await renderWithSize();
                fireEvent.pointerMove(canvas, { clientX: cursor.x, clientY: cursor.y });

                const object = new HitObject();
                activeCanvas.addCanvasObject(object, 0);
                vi.advanceTimersToNextFrame();
                await fixture.whenStable();

                expect(object.onHover).toHaveBeenCalledOnce();
                expect(getComputedStyle(canvas).cursor).toBe('pointer');
            });

            it.each<{ change: string; disappear: (object: HitObject) => void }>([
                { change: 'removed', disappear: (object) => object.removeObject() },
                { change: 'hidden', disappear: (object) => object.setVisibility(false) },
            ])('leaves an object $change under a still pointer', async ({ disappear }) => {
                const { fixture, activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                activeCanvas.addCanvasObject(object, 0);
                fireEvent.pointerMove(canvas, { clientX: cursor.x, clientY: cursor.y });

                disappear(object);
                vi.advanceTimersToNextFrame();
                await fixture.whenStable();

                expect(object.onLeave).toHaveBeenCalledOnce();
                expect(getComputedStyle(canvas).cursor).toBe('grab');
            });

            it('points at no object when the view changes after the pointer left the canvas', async () => {
                const { activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                activeCanvas.addCanvasObject(object, 0);
                fireEvent.pointerMove(canvas, { clientX: cursor.x, clientY: cursor.y });
                fireEvent.pointerLeave(canvas);
                object.onHover.mockClear();

                activeCanvas.setViewport(2);
                vi.advanceTimersToNextFrame();

                expect(object.onHover).not.toHaveBeenCalled();
            });

            it.each<{ way: string; leave: (canvas: HTMLCanvasElement, object: HitObject) => void }>([
                {
                    way: 'moves off it',
                    leave: (canvas, object) => {
                        object.isHit.mockReturnValue(false);
                        fireEvent.pointerMove(canvas);
                    },
                },
                { way: 'leaves the canvas', leave: (canvas) => fireEvent.pointerLeave(canvas) },
            ])('shows a pointer over the object until the pointer $way', async ({ leave }) => {
                const { fixture, activeCanvas, canvas } = await renderWithSize();
                const object = new HitObject();
                activeCanvas.addCanvasObject(object, 0);

                fireEvent.pointerMove(canvas, { clientX: cursor.x, clientY: cursor.y });
                await fixture.whenStable();
                expect(object.onHover).toHaveBeenCalledOnce();
                expect(getComputedStyle(canvas).cursor).toBe('pointer');

                leave(canvas, object);
                await fixture.whenStable();
                expect(object.onLeave).toHaveBeenCalledOnce();
                expect(getComputedStyle(canvas).cursor).toBe('grab');
            });

            describe('dragging', () => {
                class DraggedObject extends TestObject {
                    public override readonly isHit = vi.fn(() => true);
                    public override readonly onDrag = vi.fn();
                }

                function drag(canvas: HTMLCanvasElement, button: number = 0): void {
                    fireEvent.pointerDown(canvas, { button, clientX: cursor.x, clientY: cursor.y });
                    fireEvent.pointerMove(canvas, { clientX: cursor.x + 30, clientY: cursor.y - 10 });
                    fireEvent.pointerUp(canvas, { button });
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

                fireEvent.pointerMove(canvas, { clientX: cursor.x, clientY: cursor.y });
                await fixture.whenStable();

                expect(object.onHover).toHaveBeenCalledOnce();
                expect(getComputedStyle(canvas).cursor).toBe('grab');
            });
        });

        describe('showing an area', () => {
            const area = new Bounds(90, -31, 100, -29);
            const areaCenter: Vector = { x: 95, y: -30 };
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

            it('shows the area at once on demand', async () => {
                const { activeCanvas, object } = await renderWithSize();

                activeCanvas.showArea(area, 'instant');
                const viewport = activeCanvas.viewport();
                finishMotion();

                expectAreaShown(viewport);
                expect(object.drawObject).toHaveBeenCalledOnce();
            });

            it('shows the area of all objects', async () => {
                const { activeCanvas } = await renderWithSize();
                activeCanvas.removeObjects();
                for (const bounds of [new Bounds(90, -31, 92, -30), new Bounds(97, -30, 100, -29)]) {
                    const object = new TestObject();
                    vi.spyOn(object, 'getBounds').mockReturnValue(bounds);
                    activeCanvas.addCanvasObject(object, 0);
                }

                activeCanvas.showArea(activeCanvas.getObjectsBounds());
                finishMotion();

                expectAreaShown(activeCanvas.viewport());
            });

            it('leaves the view as it is when there are no objects to show', async () => {
                const { activeCanvas } = await renderWithSize();
                activeCanvas.removeObjects();
                const viewport = activeCanvas.viewport();

                activeCanvas.showArea(activeCanvas.getObjectsBounds());
                finishMotion();

                expect(activeCanvas.viewport()).toBe(viewport);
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

            fireEvent.pointerDown(canvas, { button: code, clientX: cursor.x, clientY: cursor.y });
            fireEvent.pointerMove(canvas, { clientX: cursor.x + 30, clientY: cursor.y });
            fireEvent.pointerUp(canvas, { button: code });

            expectPosition(activeCanvas.viewport().getWorldPosition({ x: cursor.x + 30, y: cursor.y }), grabbedPosition);
            expect(onClicked).not.toHaveBeenCalled();
        });

        it('stops panning when the button is released', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            fireEvent.pointerMove(canvas, { clientX: cursor.x + 30, clientY: cursor.y });
            fireEvent.pointerUp(canvas);
            const viewport = activeCanvas.viewport();

            fireEvent.pointerMove(canvas, { clientX: cursor.x + 60, clientY: cursor.y });

            expect(activeCanvas.viewport()).toBe(viewport);
        });

        it('reports a click at the pressed point on release, ignoring a slight movement', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            const onClicked = vi.fn();
            activeCanvas.clicked.subscribe(onClicked);
            const viewport = activeCanvas.viewport();

            fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            fireEvent.pointerMove(canvas, { clientX: cursor.x + 2, clientY: cursor.y + 2 });
            expect(onClicked).not.toHaveBeenCalled();
            fireEvent.pointerUp(canvas);

            expect(onClicked).toHaveBeenCalledExactlyOnceWith(viewport.getWorldPosition(cursor));
            expect(activeCanvas.viewport()).toBe(viewport);
        });

        it('reports no click after a drag that returns to its start', async () => {
            const { activeCanvas, canvas } = await renderWithSize();
            const onClicked = vi.fn();
            activeCanvas.clicked.subscribe(onClicked);

            fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            fireEvent.pointerMove(canvas, { clientX: cursor.x + 30, clientY: cursor.y });
            fireEvent.pointerMove(canvas, { clientX: cursor.x, clientY: cursor.y });
            fireEvent.pointerUp(canvas);

            expect(onClicked).not.toHaveBeenCalled();
        });

        it.each([
            { button: 'middle', code: 1 },
            { button: 'right', code: 2 },
        ])('reports no click of the $button button', async ({ code }) => {
            const { activeCanvas, canvas } = await renderWithSize();
            const onClicked = vi.fn();
            activeCanvas.clicked.subscribe(onClicked);

            fireEvent.pointerDown(canvas, { button: code, clientX: cursor.x, clientY: cursor.y });
            fireEvent.pointerUp(canvas, { button: code });

            expect(onClicked).not.toHaveBeenCalled();
        });

        it.each([
            { state: 'for picking a point', isPickingPoint: true, idleCursor: 'crosshair' },
            { state: 'not for picking a point', isPickingPoint: false, idleCursor: 'grab' },
        ])('shows by the cursor that the canvas is $state or being dragged', async ({ isPickingPoint, idleCursor }) => {
            const { fixture, activeCanvas, canvas } = await renderWithSize();
            activeCanvas.options.set({ isPickingPoint });
            await fixture.whenStable();
            expect(getComputedStyle(canvas).cursor).toBe(idleCursor);

            fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
            fireEvent.pointerMove(canvas, { clientX: cursor.x + 30, clientY: cursor.y });
            await fixture.whenStable();
            expect(getComputedStyle(canvas).cursor).toBe('grabbing');

            fireEvent.pointerUp(canvas);
            await fixture.whenStable();
            expect(getComputedStyle(canvas).cursor).toBe(idleCursor);
        });

        describe('hovering over an empty place', () => {
            class HitObject extends TestObject {
                public override readonly isHit = vi.fn(() => true);
            }

            async function renderWithPointer(): Promise<RenderedCanvas & { onHovered: Mock<(point: Vector | null) => void> }> {
                const rendered = await renderWithSize();
                const onHovered = vi.fn<(point: Vector | null) => void>();
                rendered.activeCanvas.hovered.subscribe(onHovered);
                fireEvent.pointerMove(rendered.canvas, { clientX: cursor.x, clientY: cursor.y });

                return { ...rendered, onHovered };
            }

            it('reports the point that a click reports', async () => {
                const { activeCanvas, canvas, onHovered } = await renderWithPointer();
                const onClicked = vi.fn();
                activeCanvas.clicked.subscribe(onClicked);

                fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
                fireEvent.pointerUp(canvas, { clientX: cursor.x, clientY: cursor.y });

                expect(onHovered.mock.lastCall![0]).not.toBeNull();
                expect(onClicked).toHaveBeenCalledExactlyOnceWith(onHovered.mock.lastCall![0]);
            });

            it.each<{ change: string; apply: (rendered: RenderedCanvas) => void }>([
                { change: 'zoomed', apply: ({ canvas }) => moveWheel(canvas, -300) },
                { change: 'moved', apply: ({ activeCanvas }) => activeCanvas.setViewport(1, new Vector(5, 7)) },
            ])('reports the point under a still pointer when the view is $change', async ({ apply }) => {
                const { onHovered, ...rendered } = await renderWithPointer();

                apply(rendered);
                finishMotion();

                const point = onHovered.mock.lastCall![0]!;
                expectPosition(rendered.activeCanvas.viewport().getViewportPosition(point), cursor);
            });

            it.each<{ reason: string; apply: (rendered: RenderedCanvas) => void }>([
                { reason: 'the pointer leaves the canvas', apply: ({ canvas }) => fireEvent.pointerLeave(canvas) },
                { reason: 'an object appears under the pointer', apply: ({ activeCanvas }) => activeCanvas.addCanvasObject(new HitObject(), 0) },
            ])('reports no point when $reason', async ({ apply }) => {
                const { onHovered, ...rendered } = await renderWithPointer();

                apply(rendered);
                finishMotion();

                expect(onHovered).toHaveBeenLastCalledWith(null);
            });

            it('reports no point during a drag and the one under the pointer right after it', async () => {
                const { activeCanvas, canvas, onHovered } = await renderWithPointer();
                const target = { clientX: cursor.x + 30, clientY: cursor.y - 10 };

                fireEvent.pointerDown(canvas, { clientX: cursor.x, clientY: cursor.y });
                fireEvent.pointerMove(canvas, target);
                finishMotion();
                expect(onHovered).toHaveBeenLastCalledWith(null);

                fireEvent.pointerUp(canvas, target);
                const position = activeCanvas.viewport().getViewportPosition(onHovered.mock.lastCall![0]!);
                expectPosition(position, new Vector(target.clientX, target.clientY));
            });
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
