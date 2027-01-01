import { Component, computed, input, output } from '@angular/core';
import { Bounds, Vector } from 'active-canvas';
import { CONTOUR_THICKNESS_PX } from './contour-look';

const SELECTION_FRAME_THICKNESS_PX = 3;
const OVERLAP_WITH_LINE_PX = 0.5;

let createdCount = 0;

/** Frame adjoining the outer side of the line of a selected contour, placed over the area of the contour on the canvas. */
@Component({
    selector: 'app-contour-ui',
    template: `
        <svg class="frame" aria-hidden="true">
            <mask [id]="maskId">
                <rect class="surroundings" fill="white" />
                <svg class="contour" preserveAspectRatio="none" [attr.viewBox]="viewBox()">
                    <polygon fill="black" stroke="black" [attr.stroke-width]="uncoveredLineThickness" [attr.points]="points()" />
                </svg>
            </mask>
            <g class="glow" [attr.mask]="'url(#' + maskId + ')'">
                <rect class="surroundings" fill="none" />
                <svg class="contour" preserveAspectRatio="none" [attr.viewBox]="viewBox()">
                    <linearGradient
                        gradientUnits="userSpaceOnUse"
                        [id]="gradientId"
                        [attr.x1]="bounds().minX"
                        [attr.y1]="bounds().minY"
                        [attr.x2]="bounds().maxX"
                        [attr.y2]="bounds().maxY"
                    >
                        <stop class="gradient-start" offset="0" />
                        <stop class="gradient-middle" offset="0.5" />
                        <stop class="gradient-end" offset="1" />
                    </linearGradient>
                    <polygon
                        fill="none"
                        [attr.stroke]="'url(#' + gradientId + ')'"
                        [attr.stroke-width]="lineWithFrameThickness"
                        [attr.points]="points()"
                    />
                </svg>
            </g>
        </svg>
    `,
    styleUrl: './contour-ui.css',
    host: {
        '[class.selected]': 'selected()',
        '(transitionend)': 'onFadeEnd()',
    },
})
export class ContourUi {
    /** Vertices of the contour in world coordinates. */
    public readonly outline = input.required<Vector[]>();

    public readonly selected = input.required<boolean>();

    /** Emitted when the frame is no longer visible after the end of the selection. */
    public readonly disappeared = output<void>();

    private readonly id = createdCount++;

    protected readonly maskId = `contour-mask-${this.id}`;

    protected readonly gradientId = `contour-gradient-${this.id}`;

    protected readonly uncoveredLineThickness = CONTOUR_THICKNESS_PX - 2 * OVERLAP_WITH_LINE_PX;

    protected readonly lineWithFrameThickness = CONTOUR_THICKNESS_PX + 2 * SELECTION_FRAME_THICKNESS_PX;

    protected readonly bounds = computed(() => Bounds.ofPoints(this.outline()));

    protected readonly viewBox = computed(() => {
        const { x, y, width, height } = this.bounds().toRect();

        return `${x} ${y} ${width} ${height}`;
    });

    protected readonly points = computed(() =>
        this.outline()
            .map(({ x, y }) => `${x},${y}`)
            .join(' '),
    );

    protected onFadeEnd(): void {
        if (!this.selected()) {
            this.disappeared.emit();
        }
    }
}
