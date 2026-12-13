import { Component, inject, signal } from '@angular/core';
import { form, FormField, max, min } from '@angular/forms/signals';
import { MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsCheckbox } from 'irr-design-system/checkbox';
import { IdsSlider } from 'irr-design-system/slider';
import { SnapshotOptions } from './snapshot-options.interface';

@Component({
    selector: 'app-snapshot-options-dialog',
    imports: [MatDialogTitle, MatDialogContent, MatDialogActions, IdsFlatButton, IdsSlider, IdsCheckbox, FormField, TranslatePipe],
    template: `
        <div class="w-[400px]">
            <h1 mat-dialog-title>{{ 'tool.snapshotDialog.title' | translate }}</h1>
            <div mat-dialog-content>
                <div class="flex flex-col gap-4">
                    <ids-slider [label]="'tool.snapshotDialog.scaleFactorLabel' | translate" [step]="1" showValue showTicks [formField]="form.scaleFactor" />
                    <ids-checkbox [label]="'tool.snapshotDialog.transparentBackgroundLabel' | translate" [formField]="form.transparentBackground" />
                </div>
            </div>
            <div mat-dialog-actions align="end">
                <ids-flat-button (clicked)="cancel()">{{ 'common.cancel' | translate }}</ids-flat-button>
                <ids-flat-button (clicked)="confirm()">{{ 'common.save' | translate }}</ids-flat-button>
            </div>
        </div>
    `,
})
export class SnapshotOptionsDialog {
    protected readonly translate = inject<TranslateService>(TranslateService);

    private readonly dialogRef = inject(MatDialogRef);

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
