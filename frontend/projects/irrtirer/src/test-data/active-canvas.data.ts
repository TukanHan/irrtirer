import { EventEmitter, signal } from '@angular/core';
import { vi } from 'vitest';
import { CanvasApi, CanvasOptions, IVector } from 'active-canvas';

export const activeCanvas: CanvasApi = {
    options: signal<CanvasOptions>({}),
    viewport: vi.fn(() => ({
        cmSize: {
            width: 0,
            height: 0,
        },
    })),
    clicked: new EventEmitter<IVector>(),
    canvasLoaded: new EventEmitter<void>(),

    redraw: vi.fn(),
    addCanvasObject: vi.fn(),
    removeObjects: vi.fn(),
    setViewport: vi.fn(),
    showArea: vi.fn(),
} as unknown as CanvasApi;
