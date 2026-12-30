export interface ApproachStep {
    /** Distance left to the target. */
    distance: number;
    speed: number;
}

/** A step towards a target that speeds up and slows down smoothly, without passing it. Time is relative to the smoothing time. */
export function approachTarget({ distance, speed }: ApproachStep, elapsed: number): ApproachStep {
    const damping = Math.exp(-elapsed);
    const speedChange = (speed + distance) * elapsed;

    return { distance: (distance + speedChange) * damping, speed: (speed - speedChange) * damping };
}

export function isTargetReached({ distance, speed }: ApproachStep, precision: number): boolean {
    return Math.abs(distance) < precision && Math.abs(speed) < precision;
}
