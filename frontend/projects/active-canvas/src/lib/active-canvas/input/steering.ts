import { Vector } from '../../geometry/vector';
import { approachTarget, isTargetReached } from '../../motion/approach';
import { isReducedMotionPreferred } from '../../motion/reduced-motion';

const PAN_PX_PER_MS = 1;

const ZOOM_PER_MS = 0.002;

const SMOOTHING_TIME_MS = 45;

const SPEED_PRECISION = 0.005;

const PUSH_SMOOTHING_TIME_MS = 45;

const PUSH_PRECISION = 0.001;

/** Speeds are relative: 1 is the full speed in a direction. */
interface SteeringMotion {
    panDirection: Vector;
    panSpeed: Vector;
    zoomDirection: number;
    zoomSpeed: number;
    zoomPoint: Vector;
    lastStepTime: number;
}

interface ZoomPush {
    zoomPoint: Vector;
    /** Logarithm of the zoom ratio still to be made. */
    remainingZoom: number;
    speed: number;
    lastStepTime: number;
}

interface SteeringStep {
    distance: number;
    speed: number;
}

/** Turns held directions and single pushes into smooth movements of the view. */
export class Steering {
    private motion: SteeringMotion | null = null;

    private push: ZoomPush | null = null;

    /** @param move gets the movement of the world in CSS px, as when it is dragged, and the canvas point to zoom around */
    constructor(private readonly move: (movement: Vector, zoomRatio: number, zoomPoint: Vector) => void) {}

    public isMoving(): boolean {
        return this.motion !== null || this.push !== null;
    }

    public stop(): void {
        this.motion = null;
        this.push = null;
    }

    /**
     * Keeps moving until both directions are zero.
     * @param zoomDirection positive brings the view closer
     */
    public steer(panDirection: Vector, zoomDirection: number, zoomPoint: Vector): void {
        this.advanceMotion();

        const { panSpeed, zoomSpeed, lastStepTime } = this.motion ?? {
            panSpeed: Vector.zero,
            zoomSpeed: 0,
            lastStepTime: performance.now(),
        };
        this.motion = { panDirection, panSpeed, zoomDirection, zoomSpeed, zoomPoint, lastStepTime };
    }

    /** Zooms smoothly by the given ratio. Pushes made during the motion add up. */
    public pushZoom(zoomPoint: Vector, zoomRatio: number): void {
        if (isReducedMotionPreferred()) {
            this.move(Vector.zero, zoomRatio, zoomPoint);
            return;
        }

        const { remainingZoom, speed, lastStepTime } = this.push ?? { remainingZoom: 0, speed: 0, lastStepTime: performance.now() };
        this.push = { zoomPoint, remainingZoom: remainingZoom + Math.log(zoomRatio), speed, lastStepTime };
    }

    public advance(): void {
        this.advanceMotion();
        this.advancePush();
    }

    private advancePush(): void {
        if (!this.push) {
            return;
        }

        const { zoomPoint, remainingZoom, speed, lastStepTime } = this.push;
        const currentTime = performance.now();
        const elapsed = (currentTime - lastStepTime) / PUSH_SMOOTHING_TIME_MS;
        const step = approachTarget({ distance: remainingZoom, speed }, elapsed);
        const isFinished = isTargetReached(step, PUSH_PRECISION);

        const madeZoom = isFinished ? remainingZoom : remainingZoom - step.distance;
        this.push = isFinished ? null : { zoomPoint, remainingZoom: step.distance, speed: step.speed, lastStepTime: currentTime };
        this.move(Vector.zero, Math.exp(madeZoom), zoomPoint);
    }

    private advanceMotion(): void {
        if (!this.motion) {
            return;
        }

        const { panDirection, panSpeed, zoomDirection, zoomSpeed, zoomPoint, lastStepTime } = this.motion;
        const currentTime = performance.now();
        const elapsedMs = currentTime - lastStepTime;
        const stepX = Steering.stepTowardsSpeed(panSpeed.x, panDirection.x, elapsedMs);
        const stepY = Steering.stepTowardsSpeed(panSpeed.y, panDirection.y, elapsedMs);
        const zoomStep = Steering.stepTowardsSpeed(zoomSpeed, zoomDirection, elapsedMs);

        const isReleased = Vector.areEqual(panDirection, Vector.zero) && zoomDirection === 0;
        const isStill = [stepX, stepY, zoomStep].every(({ speed }) => Math.abs(speed) < SPEED_PRECISION);
        if (isReleased && isStill) {
            this.motion = null;
        } else {
            this.motion = {
                panDirection,
                panSpeed: new Vector(stepX.speed, stepY.speed),
                zoomDirection,
                zoomSpeed: zoomStep.speed,
                zoomPoint,
                lastStepTime: currentTime,
            };
        }

        const viewMovement = new Vector(stepX.distance, stepY.distance);
        this.move(Vector.multiply(viewMovement, -PAN_PX_PER_MS), Math.exp(zoomStep.distance * ZOOM_PER_MS), zoomPoint);
    }

    private static stepTowardsSpeed(speed: number, targetSpeed: number, elapsedMs: number): SteeringStep {
        const damping = Math.exp(-elapsedMs / SMOOTHING_TIME_MS);
        const speedDifference = speed - targetSpeed;
        const steadyDistance = targetSpeed * elapsedMs;
        const speedChangeDistance = speedDifference * SMOOTHING_TIME_MS * (1 - damping);

        return { distance: steadyDistance + speedChangeDistance, speed: targetSpeed + speedDifference * damping };
    }
}
