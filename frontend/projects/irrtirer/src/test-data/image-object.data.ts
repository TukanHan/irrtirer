import { vi } from 'vitest';
import { Bounds } from 'active-canvas';
import { ImageObject } from '../app/shared/canvas-objects/image-object';

export const imageObjectMock: ImageObject = {
    size: { width: 100, height: 100 },
    setVisibility: vi.fn(),
    getBounds: () => new Bounds(-50, -50, 50, 50),
} as unknown as ImageObject;
