import { ConnectionPositionPair } from '@angular/cdk/overlay';

/** Side of its origin on which an overlay sits. */
export type OverlaySide = 'top' | 'right' | 'bottom' | 'left';

export function getOverlaySide(position: ConnectionPositionPair): OverlaySide {
    if (position.originY === 'top' && position.overlayY === 'bottom') {
        return 'top';
    }

    if (position.originY === 'bottom' && position.overlayY === 'top') {
        return 'bottom';
    }

    const overlayRunsRight = position.overlayX === 'start' && position.originX === 'end';
    return overlayRunsRight ? 'right' : 'left';
}
