import { Component, input } from '@angular/core';

@Component({
    selector: 'app-panel-header',
    template: `
        <h2 class="text-lg font-medium text-fg-strong text-shadow-heading">{{ title() }}</h2>
        <p class="caption line-clamp-2 min-h-[2lh]">{{ description() }}</p>
    `,
    host: { class: 'flex flex-col gap-1 mb-2 pb-4 border-b border-(--ids-color-border-control)' },
})
export class PanelHeader {
    public readonly title = input.required<string>();
    public readonly description = input<string>();
}
