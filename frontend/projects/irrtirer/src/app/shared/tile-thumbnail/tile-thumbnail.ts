import { Component, computed, input } from '@angular/core';
import { PolygonHelper } from '../../core/helpers/polygon/polygon-helper';
import { TileModel } from '../../core/models/mosaic-project.model';

@Component({
    selector: 'app-tile-thumbnail',
    template: `
        <svg class="size-7 overflow-visible p-px" aria-hidden="true" [attr.viewBox]="viewBox()">
            <polygon
                class="stroke-fg/10"
                stroke-linejoin="round"
                vector-effect="non-scaling-stroke"
                [attr.points]="points()"
                [attr.fill]="tile().color"
            />
        </svg>
    `,
    host: { class: 'block shrink-0' },
})
export class TileThumbnail {
    public readonly tile = input.required<TileModel>();

    protected readonly viewBox = computed(() => {
        const { x, y, width, height } = PolygonHelper.calculateBounds(this.tile().vertices);
        return `${x} ${y} ${width} ${height}`;
    });

    protected readonly points = computed(() =>
        this.tile()
            .vertices.map((vertex) => `${vertex.x},${vertex.y}`)
            .join(' '),
    );
}
