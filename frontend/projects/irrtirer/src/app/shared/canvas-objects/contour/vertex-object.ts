import { inputBinding, signal } from '@angular/core';
import { Bounds, CanvasObject, ObjectHtml, Vector, Viewport } from 'active-canvas';
import { VertexHandle } from './vertex-handle';

const HIT_RADIUS_PX = 12;

export class VertexObject extends CanvasObject {
    private bounds: Bounds;

    private readonly isSelected = signal(false);

    private readonly isHovered = signal(false);

    private readonly isPressed = signal(false);

    constructor(
        private position: Vector,
        private readonly onClicked: (position: Vector) => void,
        private readonly onMoved: (previousPosition: Vector, position: Vector) => void,
    ) {
        super();
        this.bounds = Bounds.ofPoints([position]);
    }

    public setSelected(isSelected: boolean): void {
        this.isSelected.set(isSelected);
    }

    public override isHit(position: Vector, viewport: Viewport): boolean {
        return Vector.distance(position, viewport.getViewportPosition(this.position)) <= HIT_RADIUS_PX;
    }

    public override onHover(): void {
        this.isHovered.set(true);
    }

    public override onLeave(): void {
        this.isHovered.set(false);
    }

    public override onPress(): void {
        this.isPressed.set(true);
    }

    public override onRelease(): void {
        this.isPressed.set(false);
    }

    public override onClick(): void {
        this.onClicked(this.position);
    }

    public override onDrag(movement: Vector): void {
        const previousPosition = this.position;
        this.position = Vector.add(previousPosition, movement);
        this.bounds = Bounds.ofPoints([this.position]);
        this.requestRedraw();
        this.onMoved(previousPosition, this.position);
    }

    public override getBounds(): Readonly<Bounds> {
        return this.bounds;
    }

    public override createHtml(): ObjectHtml {
        return {
            component: VertexHandle,
            bindings: [inputBinding('selected', this.isSelected), inputBinding('hovered', this.isHovered), inputBinding('pressed', this.isPressed)],
        };
    }

    public drawObject(): void {}
}
