import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IDS_DIALOG_DATA, IdsDialogActions, IdsDialogContent, IdsDialogRef, IdsDialogTitle } from 'irr-design-system/dialog';
import { DialogData } from './dialog-data.interface';

/** Yes/no confirmation of a destructive action, opened with `IdsDialog`; configured with `DialogData`. Closes with `true` on confirm and without a result on cancel. */
@Component({
    selector: 'app-dialog',
    imports: [IdsDialogTitle, IdsDialogContent, IdsDialogActions, IdsFlatButton],
    host: { class: 'block max-w-[400px]' },
    template: `
        <ids-dialog-title>{{ data.title }}</ids-dialog-title>
        <ids-dialog-content>{{ data.message }}</ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="cancel()">{{ noLabel }}</ids-flat-button>
            <ids-flat-button variant="danger" (clicked)="confirm()">{{ yesLabel }}</ids-flat-button>
        </ids-dialog-actions>
    `,
})
export class Dialog {
    protected readonly translate = inject<TranslateService>(TranslateService);

    protected readonly data = inject<DialogData>(IDS_DIALOG_DATA);

    private readonly dialogRef = inject<IdsDialogRef<boolean>>(IdsDialogRef);

    protected readonly noLabel: string = this.data.noCustomLabel ?? this.translate.instant('common.no');

    protected readonly yesLabel: string = this.data.yesCustomLabel ?? this.translate.instant('common.yes');

    protected cancel(): void {
        this.dialogRef.close();
    }

    protected confirm(): void {
        this.dialogRef.close(true);
    }
}
