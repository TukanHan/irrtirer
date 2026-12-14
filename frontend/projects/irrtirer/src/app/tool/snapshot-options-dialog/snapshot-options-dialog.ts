import { Component, inject, signal } from '@angular/core';
import { form, FormField, max, min } from '@angular/forms/signals';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsCheckbox } from 'irr-design-system/checkbox';
import { IdsDialogActions, IdsDialogContent, IdsDialogRef, IdsDialogTitle } from 'irr-design-system/dialog';
import { IdsSlider } from 'irr-design-system/slider';
import { SnapshotOptions } from './snapshot-options.interface';

@Component({
    selector: 'app-snapshot-options-dialog',
    imports: [IdsDialogTitle, IdsDialogContent, IdsDialogActions, IdsFlatButton, IdsSlider, IdsCheckbox, FormField, TranslatePipe],
    host: { class: 'block w-[400px]' },
    template: `
        <ids-dialog-title>{{ 'tool.snapshotDialog.title' | translate }}</ids-dialog-title>
        <ids-dialog-content>
            <div class="flex flex-col gap-4">
                <ids-slider
                    [label]="'tool.snapshotDialog.scaleFactorLabel' | translate"
                    [step]="1"
                    showValue
                    showTicks
                    [formField]="form.scaleFactor"
                />
                <ids-checkbox [label]="'tool.snapshotDialog.transparentBackgroundLabel' | translate" [formField]="form.transparentBackground" />
            </div>
        </ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="cancel()">{{ 'common.cancel' | translate }}</ids-flat-button>
            <ids-flat-button (clicked)="confirm()">{{ 'common.save' | translate }}</ids-flat-button>
        </ids-dialog-actions>
    `,
})
export class SnapshotOptionsDialog {
    protected readonly translate = inject<TranslateService>(TranslateService);

    private readonly dialogRef = inject<IdsDialogRef<SnapshotOptions>>(IdsDialogRef);

    protected readonly data = signal<SnapshotOptions>({
        scaleFactor: 2,
        transparentBackground: true,
    });

    protected readonly form = form<SnapshotOptions>(this.data, (path) => {
        min(path.scaleFactor, 1);
        max(path.scaleFactor, 4);
    });

    protected cancel(): void {
        this.dialogRef.close();
    }

    protected confirm(): void {
        this.dialogRef.close(this.data());
    }
}
