import { isReducedMotionPreferred } from './utils/reduced-motion';

const DURATION_MS = 200;

/** Smooth change of an object between two looks, e.g. normal and highlighted. While it is running, the object has to request a redraw on every draw. */
export class Transition {
    private isTurnedOn: boolean = false;

    private startProgress: number = 0;

    private startTime: number = 0;

    constructor(private readonly requestFrame: () => void) {}

    /** Turned back halfway, it returns from the current point. */
    public switchTo(isOn: boolean): void {
        if (isOn === this.isTurnedOn) {
            return;
        }

        this.startProgress = isReducedMotionPreferred() ? Number(isOn) : this.getProgress();
        this.startTime = performance.now();
        this.isTurnedOn = isOn;
        this.requestFrame();
    }

    public isRunning(): boolean {
        return this.getProgress() !== Number(this.isTurnedOn);
    }

    /** From 0 (off) to 1 (on), with a soft start and end. */
    public getStrength(): number {
        const progress = this.getProgress();

        return progress * progress * (3 - 2 * progress);
    }

    private getProgress(): number {
        const change = (performance.now() - this.startTime) / DURATION_MS;

        return this.isTurnedOn ? Math.min(this.startProgress + change, 1) : Math.max(this.startProgress - change, 0);
    }
}
