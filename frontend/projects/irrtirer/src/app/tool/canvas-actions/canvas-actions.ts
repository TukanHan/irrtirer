import { Component, inject, input } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsTooltip } from 'irr-design-system/tooltip';
import { FloatingBar } from '../../shared/floating-bar/floating-bar';
import { CanvasAction } from './canvas-action.interface';

@Component({
    selector: 'app-canvas-actions',
    imports: [IdsIcon, IdsFlatButton, IdsTooltip, FloatingBar],
    template: `
        <app-floating-bar>
            @for (action of actions(); track action.iconName) {
                <ids-flat-button
                    class="action"
                    [hidden]="action.visibility() === 'hidden'"
                    [disabled]="action.visibility() === 'disabled'"
                    [pressed]="action.pressed?.()"
                    [class.active]="action.visibility() === 'enabled' && action.pressed?.() !== false"
                    (clicked)="action.onClick()"
                    [ariaLabel]="translate.instant(action.tooltipKey)"
                    [idsTooltip]="translate.instant(action.tooltipKey)"
                    idsTooltipPosition="bottom"
                >
                    <ids-icon class="icon-weight-200" [name]="action.iconName" />
                </ids-flat-button>
            }
        </app-floating-bar>
    `,
    styleUrl: './canvas-actions.scss',
})
export class CanvasActions {
    public readonly actions = input.required<CanvasAction[]>();

    protected readonly translate = inject(TranslateService);
}
