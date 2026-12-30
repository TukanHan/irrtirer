import { Component, input, ViewEncapsulation } from '@angular/core';

/** Bubble of a tooltip with a short text; its parent places and shows it. For a hint on an element of the page, use `idsTooltip`. */
@Component({
    selector: 'ids-tooltip-panel',
    host: { class: 'ids-floating-layer ids-tooltip-panel ids-type-caption' },
    template: '{{ text() }}',
    styleUrls: ['../../styles/shared/ids-floating-layer.css', '../../styles/shared/typography/ids-type-caption.css', './tooltip-panel.css'],
    encapsulation: ViewEncapsulation.None,
})
export class IdsTooltipPanel {
    public readonly text = input.required<string>();
}
