import { afterNextRender, Component, computed, input, linkedSignal, output, viewChild } from '@angular/core';
import { injectIdsI18n } from 'irr-design-system/internal';
import { IdsSlider } from 'irr-design-system/slider';
import { IdsTextInput } from 'irr-design-system/text-input';
import { IdsColorArea } from '../color-area/color-area';
import { hexToHsv, HsvColor, hsvToHex, normalizeHex } from '../color-conversion/color-conversion';
import { IDS_COLOR_INPUT_I18N } from '../color-input-i18n/color-input-i18n';

/** Content of the color input's floating panel: the color area, the hue slider and a preview with the hex code. Takes focus when it appears. */
@Component({
    selector: 'ids-color-panel',
    imports: [IdsColorArea, IdsSlider, IdsTextInput],
    template: `
        <ids-color-area class="ids-color-panel-area" [color]="hsvColor()" (colorChange)="pick($event)" />
        <div class="ids-color-panel-controls">
            <ids-slider
                class="ids-color-panel-hue"
                hideLabel
                [label]="i18n().hue"
                [max]="360"
                [step]="1"
                [value]="hue()"
                [style.--ids-slider-thumb-color]="hueColor()"
                (valueChange)="pickHue($event)"
            />
            <div class="ids-color-panel-result">
                <span class="ids-color-panel-preview ids-color-preview" aria-hidden="true" [style.color]="hexColor()"></span>
                <ids-text-input
                    class="ids-color-panel-code"
                    hideLabel
                    [label]="i18n().hexCode"
                    [value]="hexColor()"
                    (change)="onCodeChange($event)"
                />
            </div>
        </div>
    `,
    styleUrls: ['../../styles/shared/ids-color-preview.css', './color-panel.css'],
})
export class IdsColorPanel {
    /** The color as `#RRGGBB`. */
    public readonly color = input.required<string>();

    public readonly colorChange = output<string>();

    protected readonly i18n = injectIdsI18n(IDS_COLOR_INPUT_I18N);

    protected readonly hsvColor = linkedSignal<string, HsvColor>({
        source: this.color,
        computation: (hex, previous) => {
            const isOwnChange = previous !== undefined && hsvToHex(previous.value) === hex;
            return isOwnChange ? previous.value : hexToHsv(hex);
        },
    });

    protected readonly hexColor = computed(() => hsvToHex(this.hsvColor()));

    protected readonly hue = computed(() => Math.round(this.hsvColor().hue));

    protected readonly hueColor = computed(() => hsvToHex({ hue: this.hue(), saturation: 1, value: 1 }));

    private readonly colorArea = viewChild.required(IdsColorArea);

    constructor() {
        afterNextRender(() => this.colorArea().focus());
    }

    protected pickHue(hue: number): void {
        this.pick({ ...this.hsvColor(), hue });
    }

    protected onCodeChange(event: Event): void {
        const input = event.target as HTMLInputElement;
        const hex = normalizeHex(input.value);

        if (hex !== null) {
            this.pick(hexToHsv(hex));
        }
        input.value = this.hexColor();
    }

    protected pick(color: HsvColor): void {
        this.hsvColor.set(color);
        this.colorChange.emit(hsvToHex(color));
    }
}
