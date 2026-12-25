import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IdsProgress } from 'irr-design-system/progress';
import { InfoState, InfoStateType } from './progress-info.interface';

const LABEL_KEYS: Record<InfoStateType, string> = {
    init: 'tool.generation.progress.meshGeneration',
    progress: 'tool.generation.progress.generating',
    done: 'tool.generation.progress.done',
    stopped: 'tool.generation.progress.stopped',
};

@Component({
    selector: 'app-progress-info',
    imports: [IdsProgress, TranslatePipe],
    template: `
        @let info = infoState();
        @if (info.type === 'done' || info.type === 'stopped') {
            <span class="caption-strong">{{ labelKey() | translate }}</span>
            <span class="caption">{{ 'tool.generation.progress.summary' | translate: { tiles: info.tileCount, sectors: info.sectorCount } }}</span>
        } @else {
            <div class="flex justify-between">
                <span class="caption-strong">{{ labelKey() | translate }}</span>
                @if (info.type === 'progress') {
                    <span class="caption tabular-nums">{{ percent() }}%</span>
                }
            </div>
            <ids-progress [ariaLabel]="labelKey() | translate" [value]="fraction()" />
            @if (info.type === 'progress') {
                <div class="flex justify-between gap-2 caption">
                    <span class="shrink-0">{{
                        'tool.generation.progress.sector' | translate: { current: info.sectorNumber, total: info.sectorCount }
                    }}</span>
                    <span class="truncate">{{ info.sectorName }}</span>
                </div>
            }
        }
        @if (isOutdated()) {
            <span class="border-t border-panel-card-line pt-2 caption">{{ 'tool.generation.progress.outdated' | translate }}</span>
        }
    `,
    host: {
        class: 'grid gap-2 rounded-(--ids-radius-md) border border-panel-card-line px-3 py-2.5',
    },
})
export class ProgressInfo {
    public readonly infoState = input.required<InfoState>();

    public readonly isOutdated = input<boolean>(false);

    protected readonly labelKey = computed(() => LABEL_KEYS[this.infoState().type]);

    protected readonly fraction = computed(() => {
        const info = this.infoState();
        return info.type === 'progress' ? info.fraction : undefined;
    });

    protected readonly percent = computed(() => Math.round((this.fraction() ?? 0) * 100));
}
