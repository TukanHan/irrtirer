import { EventEmitter, signal } from '@angular/core';
import { vi } from 'vitest';
import { CanvasApi, CanvasOptions, Vector } from 'active-canvas';

export const activeCanvas: CanvasApi = {
    options: signal<CanvasOptions>({}),
    viewport: vi.fn(() => ({
        cmSize: {
            width: 0,
            height: 0,
        },
    })),
    clicked: new EventEmitter<Vector>(),
    hovered: new EventEmitter<Vector | null>(),
    canvasLoaded: new EventEmitter<void>(),

    redraw: vi.fn(),
    addCanvasObject: vi.fn(),
    removeObjects: vi.fn(),
    setViewport: vi.fn(),
    showArea: vi.fn(),
} as unknown as CanvasApi;
