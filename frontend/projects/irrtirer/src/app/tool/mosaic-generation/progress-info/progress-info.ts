import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IdsProgress } from 'irr-design-system/progress';
import { InfoState } from './progress-info.interface';

@Component({
    selector: 'app-progress-info',
    imports: [IdsProgress, TranslatePipe],
    template: `
        @let info = infoState();
        @if (info.type === 'done') {
            <span class="text-xs font-medium text-fg-strong">{{ 'tool.generation.progress.done' | translate }}</span>
            <span class="text-xs text-fg-muted">{{
                'tool.generation.progress.summary' | translate: { tiles: info.tileCount, sectors: info.sectorCount }
            }}</span>
        } @else {
            <div class="flex justify-between text-xs">
                <span class="font-medium text-fg-strong">{{ labelKey() | translate }}</span>
                @if (info.type === 'progress') {
                    <span class="text-fg-muted">{{ percent() }}%</span>
                }
            </div>
            <ids-progress [ariaLabel]="labelKey() | translate" [value]="fraction()" />
            @if (info.type === 'progress') {
                <div class="flex justify-between gap-2 text-xs text-fg-muted">
                    <span class="shrink-0">{{
                        'tool.generation.progress.sector' | translate: { current: info.sectorNumber, total: info.sectorCount }
                    }}</span>
                    <span class="truncate">{{ info.sectorName }}</span>
                </div>
            }
        }
    `,
    styleUrl: './progress-info.css',
    host: {
        class: 'grid gap-2 rounded-(--ids-radius-md) border border-(--ids-color-border-control) bg-panel px-3 py-2.5 data-done:border-(--ids-color-accent)/50 data-done:shadow-(--ids-glow-accent-fill)',
        '[attr.data-done]': "infoState().type === 'done' ? '' : null",
    },
})
export class ProgressInfo {
    public readonly infoState = input.required<InfoState>();

    protected readonly labelKey = computed(() =>
        this.infoState().type === 'progress' ? 'tool.generation.progress.generating' : 'tool.generation.progress.meshGeneration',
    );

    protected readonly fraction = computed(() => {
        const info = this.infoState();
        return info.type === 'progress' ? info.fraction : undefined;
    });

    protected readonly percent = computed(() => Math.round((this.fraction() ?? 0) * 100));
}
