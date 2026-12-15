import { Component, computed, ElementRef, inject, model, signal, viewChild } from '@angular/core';
import { injectIdsI18n } from 'irr-design-system/internal';
import { HsvColor, hsvToHex } from '../color-conversion/color-conversion';
import { IDS_COLOR_INPUT_I18N } from '../color-input-i18n/color-input-i18n';

type Axis = 'saturation' | 'value';

const KEY_STEP = 0.01;
const LARGE_KEY_STEP = 0.1;

/**
 * Area for picking the saturation (horizontally) and brightness (vertically) of a color.
 * Renders two native `<input type="range">`, one per axis, as a single tab stop; the arrow keys move between them.
 */
@Component({
    selector: 'ids-color-area',
    host: {
        '[style.background-color]': 'hueColor()',
        '(mousedown)': '$event.preventDefault()',
        '(pointerdown)': 'onPointerDown($event)',
        '(pointermove)': 'onPointerMove($event)',
    },
    template: `
        <div class="ids-color-area-thumb" [style.left.%]="saturationPercent()" [style.top.%]="100 - brightnessPercent()">
            <div class="ids-color-area-indicator ids-focus-ring" [style.background-color]="hexColor()">
                <input
                    #saturationSlider
                    type="range"
                    class="ids-color-area-slider"
                    [attr.aria-label]="i18n().saturation"
                    [tabindex]="activeAxis() === 'saturation' ? 0 : -1"
                    [value]="saturationPercent()"
                    (input)="onSliderInput('saturation', $event)"
                    (keydown)="onKeydown($event)"
                />
                <input
                    #brightnessSlider
                    type="range"
                    class="ids-color-area-slider"
                    aria-orientation="vertical"
                    [attr.aria-label]="i18n().brightness"
                    [tabindex]="activeAxis() === 'value' ? 0 : -1"
                    [value]="brightnessPercent()"
                    (input)="onSliderInput('value', $event)"
                    (keydown)="onKeydown($event)"
                />
            </div>
        </div>
    `,
    styleUrls: ['../../styles/shared/ids-focus-ring.css', './color-area.css'],
})
export class IdsColorArea {
    public readonly color = model.required<HsvColor>();

    protected readonly i18n = injectIdsI18n(IDS_COLOR_INPUT_I18N);

    protected readonly hueColor = computed(() => hsvToHex({ hue: this.color().hue, saturation: 1, value: 1 }));

    protected readonly hexColor = computed(() => hsvToHex(this.color()));

    protected readonly saturationPercent = computed(() => Math.round(this.color().saturation * 100));

    protected readonly brightnessPercent = computed(() => Math.round(this.color().value * 100));

    protected readonly activeAxis = signal<Axis>('saturation');

    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

    private readonly saturationSlider = viewChild.required<ElementRef<HTMLInputElement>>('saturationSlider');

    private readonly brightnessSlider = viewChild.required<ElementRef<HTMLInputElement>>('brightnessSlider');

    public focus(): void {
        const slider = this.activeAxis() === 'saturation' ? this.saturationSlider() : this.brightnessSlider();
        slider.nativeElement.focus();
    }

    protected onPointerDown(event: PointerEvent): void {
        if (event.button !== 0) {
            return;
        }

        this.host.nativeElement.setPointerCapture(event.pointerId);
        this.focus();
        this.pickAt(event);
    }

    protected onPointerMove(event: PointerEvent): void {
        if (this.host.nativeElement.hasPointerCapture(event.pointerId)) {
            this.pickAt(event);
        }
    }

    protected onSliderInput(axis: Axis, event: Event): void {
        const percent = (event.target as HTMLInputElement).valueAsNumber;
        this.setAxis(axis, percent / 100);
    }

    protected onKeydown(event: KeyboardEvent): void {
        const step = event.shiftKey ? LARGE_KEY_STEP : KEY_STEP;

        switch (event.key) {
            case 'ArrowRight':
                this.moveAlong('saturation', step);
                break;
            case 'ArrowLeft':
                this.moveAlong('saturation', -step);
                break;
            case 'ArrowUp':
                this.moveAlong('value', step);
                break;
            case 'ArrowDown':
                this.moveAlong('value', -step);
                break;
            default:
                return;
        }
        event.preventDefault();
    }

    private moveAlong(axis: Axis, step: number): void {
        this.activeAxis.set(axis);
        this.focus();
        this.setAxis(axis, this.color()[axis] + step);
    }

    private setAxis(axis: Axis, fraction: number): void {
        this.color.update((color) => ({ ...color, [axis]: clampFraction(fraction) }));
    }

    private pickAt(event: PointerEvent): void {
        const { left, top, width, height } = this.host.nativeElement.getBoundingClientRect();
        const saturation = clampFraction((event.clientX - left) / width);
        const value = clampFraction(1 - (event.clientY - top) / height);

        this.color.update(({ hue }) => ({ hue, saturation, value }));
    }
}

function clampFraction(fraction: number): number {
    return Math.min(1, Math.max(0, fraction));
}
