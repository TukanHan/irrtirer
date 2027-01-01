import { Component, computed, input } from '@angular/core';
import { Bounds, Vector } from 'active-canvas';
import { IdsTooltipPanel } from 'irr-design-system/tooltip';

const NAME_LENGTH = 8;
const SURROUNDINGS = '-100% -100%, 200% -100%, 200% 200%, -100% 200%, -100% -100%';

/** Frame with the name of a tile under the pointer and a line along the edge of a selected one, placed over the area of the tile on the canvas. */
@Component({
    selector: 'app-tile-highlight',
    imports: [IdsTooltipPanel],
    template: `
        <div class="hover-frame" [style.opacity]="highlightStrength()"></div>
        <div class="selection" [style.opacity]="selectionStrength()">
            <svg class="selection-glow" preserveAspectRatio="none" aria-hidden="true" viewBox="0 0 100 100" [style.clip-path]="surroundingsClip()">
                <polygon [attr.points]="points()" />
            </svg>
            <svg preserveAspectRatio="none" aria-hidden="true" viewBox="0 0 100 100">
                <linearGradient x1="-50%" y1="-50%" x2="150%" y2="150%" [id]="gradientId()">
                    <stop class="selection-gradient-start" offset="0" />
                    <stop class="selection-gradient-middle" offset="0.5" />
                    <stop class="selection-gradient-end" offset="1" />
                </linearGradient>
                <polygon [attr.points]="points()" [attr.stroke]="'url(#' + gradientId() + ')'" />
            </svg>
        </div>
        <div class="name">
            <ids-tooltip-panel [style.opacity]="highlightStrength()" [text]="name()" />
        </div>
    `,
    styleUrl: './tile-highlight.css',
})
export class TileHighlight {
    public readonly tileId = input.required<string>();

    /** Vertices of the tile in world coordinates. */
    public readonly outline = input.required<Vector[]>();

    /** Opacity of the neutral frame and the name. */
    public readonly highlightStrength = input.required<number>();

    /** Opacity of the line of the selection. */
    public readonly selectionStrength = input.required<number>();

    protected readonly name = computed(() => this.tileId().slice(0, NAME_LENGTH));

    protected readonly gradientId = computed(() => `tile-selection-${this.tileId()}`);

    private readonly verticesInPercent = computed(() => {
        const { x: left, y: top, width, height } = Bounds.ofPoints(this.outline()).toRect();

        return this.outline().map(({ x, y }) => new Vector(((x - left) / width) * 100, ((y - top) / height) * 100));
    });

    protected readonly points = computed(() =>
        this.verticesInPercent()
            .map(({ x, y }) => `${x},${y}`)
            .join(' '),
    );

    protected readonly surroundingsClip = computed(() => {
        const vertices = this.verticesInPercent();
        const hole = [...vertices, vertices[0]].map(({ x, y }) => `${x}% ${y}%`).join(', ');

        return `polygon(evenodd, ${SURROUNDINGS}, ${hole})`;
    });
}
