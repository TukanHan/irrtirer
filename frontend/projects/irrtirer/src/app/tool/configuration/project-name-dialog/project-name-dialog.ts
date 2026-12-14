import { Component, inject, signal } from '@angular/core';
import { form, FormField, pattern, required } from '@angular/forms/signals';
import { TranslatePipe } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IDS_DIALOG_DATA, IdsDialogActions, IdsDialogContent, IdsDialogRef, IdsDialogTitle } from 'irr-design-system/dialog';
import { IdsError } from 'irr-design-system/form';
import { IdsTextInput } from 'irr-design-system/text-input';

export interface ProjectNameDialogData {
    defaultName: string;
}

interface FileNameFormData {
    name: string;
}

@Component({
    selector: 'app-project-name-dialog',
    imports: [IdsTextInput, IdsError, IdsDialogTitle, IdsDialogContent, IdsDialogActions, TranslatePipe, FormField, IdsFlatButton],
    host: { class: 'block w-[350px]' },
    template: `
        <ids-dialog-title>{{ 'tool.config.menu.saveProject' | translate }}</ids-dialog-title>
        <ids-dialog-content>
            <ids-text-input
                class="w-full"
                [formField]="form.name"
                [label]="'tool.config.menu.fileName' | translate"
                placeholder="{{ 'title' | translate }}"
            >
                <ids-error>{{ 'tool.config.menu.enterValidName' | translate }}</ids-error>
            </ids-text-input>
        </ids-dialog-content>
        <ids-dialog-actions>
            <ids-flat-button (clicked)="cancel()"> {{ 'common.cancel' | translate }} </ids-flat-button>
            <ids-flat-button (clicked)="confirm()" [disabled]="!form().valid()"> {{ 'common.save' | translate }} </ids-flat-button>
        </ids-dialog-actions>
    `,
})
export class ProjectNameDialog {
    protected readonly data = inject<ProjectNameDialogData>(IDS_DIALOG_DATA);

    private readonly dialogRef = inject<IdsDialogRef<string>>(IdsDialogRef);

    private readonly value = signal<FileNameFormData>({
        name: this.data.defaultName,
    });

    protected readonly form = form(this.value, (schemaPath) => {
        required(schemaPath.name);
        pattern(schemaPath.name, /^(?!(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.[^.]*)?$)[^<>:"/\\|?*\x00-\x1F]+$/i);
    });

    protected cancel(): void {
        this.dialogRef.close();
    }

    protected confirm(): void {
        this.dialogRef.close(this.form.name().value());
    }
}
