import { Dialog } from '@angular/cdk/dialog';
import { Component, inject, input, viewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { CanvasApi } from 'active-canvas';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsMenu, IdsMenuItem, IdsMenuSeparator, IdsMenuTrigger } from 'irr-design-system/menu';
import { IdsTooltip } from 'irr-design-system/tooltip';
import { FloatingBar } from '../../shared/floating-bar/floating-bar';
import { CanvasAction } from './canvas-action.interface';

@Component({
    selector: 'app-canvas-actions',
    imports: [IdsIcon, IdsFlatButton, IdsTooltip, IdsMenu, IdsMenuItem, IdsMenuSeparator, IdsMenuTrigger, FloatingBar],
    host: {
        '(document:keydown.control.space)': 'onFocusShortcut($event)',
        '(document:keydown.code.shift.digit1)': 'onShowAllShortcut($event)',
    },
    template: `
        <app-floating-bar>
            @for (action of actions(); track action.iconName) {
                <ids-flat-button
                    class="button-size-8"
                    [hidden]="action.visibility() === 'hidden'"
                    [disabled]="action.visibility() === 'disabled'"
                    [pressed]="action.pressed?.()"
                    [class]="action.visibility() === 'enabled' && action.pressed?.() !== false ? 'button-content-fg' : 'button-content-fg-muted'"
                    (clicked)="action.onClick()"
                    [ariaLabel]="translate.instant(action.tooltipKey)"
                    [idsTooltip]="translate.instant(action.tooltipKey)"
                    idsTooltipPosition="bottom"
                >
                    <ids-icon class="icon-weight-200" [name]="action.iconName" />
                </ids-flat-button>
            }
            <ids-flat-button
                class="button-size-8 button-content-fg"
                [ariaLabel]="translate.instant('tool.controls.label')"
                [idsTooltip]="translate.instant('tool.controls.label')"
                idsTooltipPosition="bottom"
                [idsMenuTriggerFor]="controlsMenu"
            >
                <ids-icon class="icon-weight-200" name="gamepad" />
            </ids-flat-button>
        </app-floating-bar>
        <ids-menu #controlsMenu>
            <ids-menu-item shortcut="Control+Space" (clicked)="focusCanvasAfterMenuCloses()">
                {{ translate.instant('tool.controls.useKeyboard') }}
            </ids-menu-item>
            <ids-menu-item shortcut="Shift+1" (clicked)="showAll()">
                {{ translate.instant('tool.controls.showAll') }}
            </ids-menu-item>
            <ids-menu-separator />
            <div class="caption flex justify-between gap-4 px-3 py-1">
                <span>{{ translate.instant('tool.controls.pan') }}</span>
                <span>← ↑ ↓ →</span>
            </div>
            <div class="caption flex justify-between gap-4 px-3 py-1">
                <span>{{ translate.instant('tool.controls.zoom') }}</span>
                <span>+ -</span>
            </div>
        </ids-menu>
    `,
})
export class CanvasActions {
    public readonly actions = input.required<CanvasAction[]>();

    public readonly canvas = input.required<CanvasApi>();

    protected readonly translate = inject(TranslateService);

    private readonly dialog = inject(Dialog);

    private readonly controlsMenu = viewChild.required<IdsMenu>('controlsMenu');

    protected onFocusShortcut(event: Event): void {
        event.preventDefault();

        if (!this.isDialogOpen()) {
            this.controlsMenu().close();
            this.canvas().focus();
        }
    }

    protected onShowAllShortcut(event: Event): void {
        const isTyping = event.target instanceof HTMLInputElement;
        if (!isTyping && !this.isDialogOpen()) {
            this.showAll();
        }
    }

    protected showAll(): void {
        this.canvas().showArea(this.canvas().getObjectsBounds());
    }

    protected focusCanvasAfterMenuCloses(): void {
        queueMicrotask(() => this.canvas().focus());
    }

    private isDialogOpen(): boolean {
        return this.dialog.openDialogs.length > 0;
    }
}
