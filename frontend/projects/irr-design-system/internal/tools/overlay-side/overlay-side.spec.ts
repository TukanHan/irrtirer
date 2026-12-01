import { ConnectionPositionPair } from '@angular/cdk/overlay';
import { describe, expect, it } from 'vitest';
import { getOverlaySide, OverlaySide } from './overlay-side';

describe('getOverlaySide', () => {
    it.each<{ position: ConnectionPositionPair; expected: OverlaySide }>([
        { position: { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' }, expected: 'bottom' },
        { position: { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom' }, expected: 'top' },
        { position: { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center' }, expected: 'right' },
        { position: { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center' }, expected: 'left' },
    ])('returns $expected for $position.originX/$position.originY to $position.overlayX/$position.overlayY', ({ position, expected }) => {
        const side = getOverlaySide(position);

        expect(side).toBe(expected);
    });
});
