import { Component, computed, effect, inject, signal } from '@angular/core';
import { FieldState, form, FormField, FormRoot, max, min, readonly, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { IdsFramedButton } from 'irr-design-system/action';
import { IdsError, IdsSuffix } from 'irr-design-system/form';
import { IdsNumberInput } from 'irr-design-system/number-input';
import { IdsSnackbar } from 'irr-design-system/snackbar';
import { FormHelper } from '../../../core/helpers/form-helper/form-helper';
import { MosaicProjectModel } from '../../../core/models/mosaic-project.model';
import { MosaicProjectActions } from '../../../core/state/mosaic-project/mosaic-project.actions';
import { selectMosaicConfig } from '../../../core/state/mosaic-project/mosaic-project.selectors';
import { PanelHeader } from '../../../shared/panel-header/panel-header';
import { ConfigurationEventBus } from '../configuration-event-bus';

const MIN_WIDTH: number = 1;
const MAX_WIDTH: number = 1000;

interface ProjectConfigForm {
    mosaicWidth: number;
    mosaicImage: File | null;
}

@Component({
    selector: 'app-config-project',
    imports: [TranslatePipe, IdsFramedButton, IdsNumberInput, IdsError, IdsSuffix, FormField, FormRoot, PanelHeader],
    template: `
        <app-panel-header [title]="'tool.config.menu.projectSettings' | translate" [description]="'tool.config.project.description' | translate" />

        <div class="flex flex-row gap-2.5">
            <ids-framed-button class="flex-1" (clicked)="navigateToConfiguration()"> {{ 'common.return' | translate }} </ids-framed-button>
            <ids-framed-button
                class="flex-1"
                (clicked)="trySave()"
                [hidden]="isReadOnlyMode()"
                [variant]="this.form().valid() ? 'accent' : 'neutral'"
            >
                {{ 'common.confirm' | translate }}
            </ids-framed-button>
        </div>

        <form class="flex flex-col gap-4" [formRoot]="form">
            <input #imageUploader hidden type="file" (change)="onImageSelected($event)" accept=".jpg, .png, .jpeg, .gif, .bmp, .tif, .tiff|image/*" />

            <ids-framed-button
                [variant]="form.mosaicImage().valid() ? 'neutral' : 'accent'"
                (clicked)="imageUploader.click()"
                [hidden]="isReadOnlyMode()"
                type="button"
            >
                {{ (form.mosaicImage().valid() ? 'tool.config.project.changeImage' : 'tool.config.project.chooseImage') | translate }}
            </ids-framed-button>

            <ids-number-input [formField]="form.mosaicWidth" [label]="'tool.config.project.mosaicWidth' | translate">
                <span idsSuffix>{{ 'common.cm' | translate }}</span>
                @if (getFieldErrorLabel(form.mosaicWidth()); as error) {
                    <ids-error>{{ error }}</ids-error>
                }
            </ids-number-input>
        </form>
    `,
    host: { class: 'flex flex-col gap-5' },
})
export class ConfigProject {
    private readonly snackbar = inject(IdsSnackbar);

    private readonly router = inject(Router);

    private readonly configEventBus = inject(ConfigurationEventBus);

    private readonly store = inject(Store);

    private readonly translate = inject(TranslateService);

    protected readonly mosaicConfig = this.store.selectSignal(selectMosaicConfig);

    protected readonly isReadOnlyMode = computed<boolean>(() => !!this.mosaicConfig());

    private readonly errorLabels: Record<string, () => string> = {
        min: () => this.translate.instant('tool.config.project.mosaicMinWidthErrorMessage', { width: MIN_WIDTH }),
        max: () => this.translate.instant('tool.config.project.mosaicMaxWidthErrorMessage', { width: MAX_WIDTH }),
        required: () => this.translate.instant('tool.config.project.mosaicWidthRequiredErrorMessage'),
    };

    private readonly formData = signal<ProjectConfigForm>({
        mosaicWidth: this.mosaicConfig()?.mosaicWidth ?? 100,
        mosaicImage: null,
    });

    protected form = form<ProjectConfigForm>(this.formData, (schemaPath) => {
        required(schemaPath.mosaicWidth);
        min(schemaPath.mosaicWidth, MIN_WIDTH);
        max(schemaPath.mosaicWidth, MAX_WIDTH);
        readonly(schemaPath.mosaicWidth, { when: () => this.isReadOnlyMode() });

        required(schemaPath.mosaicImage);
    });

    protected readonly formValueChangedEffect = effect(() => {
        if (this.form().valid()) {
            const reader = new FileReader();
            reader.readAsDataURL(this.form.mosaicImage().value()!);
            reader.onload = (readingEvent: ProgressEvent<FileReader>) => {
                this.configEventBus.emitImageChange(
                    {
                        base64Image: readingEvent.target?.result as string,
                        mosaicWidth: this.form.mosaicWidth().value(),
                    },
                    true,
                );
            };
        } else {
            this.configEventBus.emitImageChange(null, false);
        }
    });

    protected navigateToConfiguration(): void {
        this.router.navigate(['/tool/config']);
    }

    protected trySave(): void {
        if (this.form().valid()) {
            this.save();
        } else {
            const errorMessage = this.getErrorMessage();
            this.snackbar.open(errorMessage!, { variant: 'danger', persistent: false });
        }
    }

    private save(): void {
        const projectFromValue = this.formData();

        const reader = new FileReader();
        reader.readAsDataURL(projectFromValue.mosaicImage!);
        reader.onload = (readingEvent: ProgressEvent<FileReader>) => {
            const image: string = readingEvent.target?.result as string;
            const project: MosaicProjectModel = {
                config: {
                    base64Image: image,
                    mosaicWidth: projectFromValue.mosaicWidth,
                },
                tilesSets: [],
                sectors: [],
            };

            this.createNewProject(project);
            this.snackbar.open(this.translate.instant('tool.config.project.projectCreated'));
            this.navigateToConfiguration();
        };
    }

    private createNewProject(project: MosaicProjectModel): void {
        this.store.dispatch(MosaicProjectActions.projectCreated({ project }));
    }

    private getErrorMessage(): string | null {
        if (!this.form.mosaicImage().valid()) {
            return this.translate.instant('tool.config.project.selectImageErrorMessage');
        } else if (!this.form.mosaicWidth().valid()) {
            return this.getFieldErrorLabel(this.form.mosaicWidth());
        }

        return null;
    }

    protected getFieldErrorLabel(field: FieldState<unknown>): string | null {
        return FormHelper.getFieldErrorLabel(field, this.errorLabels);
    }

    protected onImageSelected(event: Event): void {
        const target = event.target as HTMLInputElement;
        const file = target.files?.item(0) ?? null;
        this.formData.update((state) => ({ ...state, mosaicImage: file }));
    }
}
