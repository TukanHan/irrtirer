import { Vector } from '../../geometry/vector';

const PAN_PX_PER_MS = 1;

const ZOOM_PER_MS = 0.0012;

const SMOOTHING_TIME_MS = 45;

const SPEED_PRECISION = 0.005;

/** Speeds are relative: 1 is the full speed in a direction. */
interface SteeringMotion {
    panDirection: Vector;
    panSpeed: Vector;
    zoomDirection: number;
    zoomSpeed: number;
    lastStepTime: number;
}

interface SteeringStep {
    distance: number;
    speed: number;
}

/** Turns held directions into movements of the view, speeding up and slowing down smoothly. */
export class Steering {
    private motion: SteeringMotion | null = null;

    /** @param move gets the movement of the world in CSS px, as when it is dragged */
    constructor(private readonly move: (movement: Vector, zoomRatio: number) => void) {}

    public isMoving(): boolean {
        return this.motion !== null;
    }

    public stop(): void {
        this.motion = null;
    }

    /**
     * Keeps moving until both directions are zero.
     * @param zoomDirection positive brings the view closer
     */
    public steer(panDirection: Vector, zoomDirection: number): void {
        this.advance();

        const { panSpeed, zoomSpeed, lastStepTime } = this.motion ?? {
            panSpeed: Vector.zero,
            zoomSpeed: 0,
            lastStepTime: performance.now(),
        };
        this.motion = { panDirection, panSpeed, zoomDirection, zoomSpeed, lastStepTime };
    }

    public advance(): void {
        if (!this.motion) {
            return;
        }

        const { panDirection, panSpeed, zoomDirection, zoomSpeed, lastStepTime } = this.motion;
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
            const nextPanSpeed = new Vector(stepX.speed, stepY.speed);
            this.motion = { panDirection, panSpeed: nextPanSpeed, zoomDirection, zoomSpeed: zoomStep.speed, lastStepTime: currentTime };
        }

        const viewMovement = new Vector(stepX.distance, stepY.distance);
        this.move(Vector.multiply(viewMovement, -PAN_PX_PER_MS), Math.exp(zoomStep.distance * ZOOM_PER_MS));
    }

    private static stepTowardsSpeed(speed: number, targetSpeed: number, elapsedMs: number): SteeringStep {
        const damping = Math.exp(-elapsedMs / SMOOTHING_TIME_MS);
        const speedDifference = speed - targetSpeed;
        const steadyDistance = targetSpeed * elapsedMs;
        const speedChangeDistance = speedDifference * SMOOTHING_TIME_MS * (1 - damping);

        return { distance: steadyDistance + speedChangeDistance, speed: targetSpeed + speedDifference * damping };
    }
}
