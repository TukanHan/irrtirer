import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { form, max, min, required, validate, FieldState, submit, FormField } from '@angular/forms/signals';
import { MatAutocomplete, MatAutocompleteTrigger, MatOption } from '@angular/material/autocomplete';
import { MatDialog } from '@angular/material/dialog';
import { MatFormField, MatLabel, MatError } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { IdsFramedButton } from 'irr-design-system/action';
import { IdsError, IdsSuffix } from 'irr-design-system/form';
import { IdsNumberInput } from 'irr-design-system/number-input';
import { FormHelper } from '../../../core/helpers/form-helper/form-helper';
import { ImageHelper } from '../../../core/helpers/image-helper';
import { GeneratedTilesSet, TilesSet } from '../../../core/models/mosaic-project.model';
import { MosaicProjectActions } from '../../../core/state/mosaic-project/mosaic-project.actions';
import { selectMosaicConfig, selectMosaicImage, selectTilesSets } from '../../../core/state/mosaic-project/mosaic-project.selectors';
import { Dialog } from '../../../shared/dialog/dialog';
import { DialogData } from '../../../shared/dialog/dialog-data.interface';
import { TileGenerator } from './tile-generator';

const MIN_RADIUS: number = 0.1;
const MAX_RADIUS: number = 1000;
const RADIUS_STEP: number = 0.1;
const MIN_COUNT: number = 1;

interface RandomTileSetModel {
    name: string;
    minRadius: number | null;
    maxRadius: number | null;
    count: number | null;
}

@Component({
    selector: 'app-random-tiles',
    imports: [
        MatFormField,
        MatLabel,
        MatError,
        MatInput,
        TranslatePipe,
        IdsFramedButton,
        MatAutocomplete,
        MatAutocompleteTrigger,
        MatOption,
        FormField,
        IdsNumberInput,
        IdsError,
        IdsSuffix,
    ],
    template: `
        <div class="actions">
            <ids-framed-button class="flex-1" (clicked)="navigateToMenu()"> {{ 'common.return' | translate }} </ids-framed-button>
            <ids-framed-button class="flex-1" variant="accent" (clicked)="trySaveTileSet()">
                {{ 'tool.tiles.random.randomTiles' | translate }}
            </ids-framed-button>
        </div>

        <form class="form">
            <mat-form-field subscriptSizing="dynamic" class="density-3">
                <mat-label>{{ 'tool.tiles.random.seriesName' | translate }}</mat-label>
                <input matInput type="text" [formField]="form.name" [matAutocomplete]="auto" />
                <mat-autocomplete #auto="matAutocomplete">
                    @for (option of existingSeriesNames(); track option) {
                        <mat-option [value]="option" [disabled]="immutableSeriesNames().includes(option)"> {{ option }} </mat-option>
                    }
                </mat-autocomplete>
                <mat-error>{{ getFieldErrorLabel(form.name()) }}</mat-error>
            </mat-form-field>

            <ids-number-input [formField]="form.minRadius" [label]="'tool.tiles.random.minRadius' | translate" [step]="radiusStep">
                <span idsSuffix>{{ 'common.cm' | translate }}</span>
                @if (getFieldErrorLabel(form.minRadius()); as error) {
                    <ids-error>{{ error }}</ids-error>
                }
            </ids-number-input>

            <ids-number-input [formField]="form.maxRadius" [label]="'tool.tiles.random.maxRadius' | translate" [step]="radiusStep">
                <span idsSuffix>{{ 'common.cm' | translate }}</span>
                @if (getFieldErrorLabel(form.maxRadius()); as error) {
                    <ids-error>{{ error }}</ids-error>
                }
            </ids-number-input>

            <ids-number-input [formField]="form.count" [label]="'tool.tiles.random.count' | translate">
                @if (getFieldErrorLabel(form.count()); as error) {
                    <ids-error>{{ error }}</ids-error>
                }
            </ids-number-input>
        </form>
    `,
    styleUrl: './random-tiles.scss',
})
export class RandomTiles implements OnInit {
    private readonly router = inject(Router);

    private readonly route = inject(ActivatedRoute);

    private readonly store = inject(Store);

    private readonly snackBar = inject(MatSnackBar);

    private readonly translate = inject(TranslateService);

    private readonly dialog = inject(MatDialog);

    protected readonly radiusStep = RADIUS_STEP;

    private readonly tilesSetsSignal = this.store.selectSignal(selectTilesSets);

    private readonly mosaicConfig = this.store.selectSignal(selectMosaicConfig);

    private readonly maxRadius = computed<number>(() => {
        const mosaicWidth = this.mosaicConfig()?.mosaicWidth;
        return mosaicWidth ? Math.min(MAX_RADIUS, mosaicWidth / 2) : MAX_RADIUS;
    });

    protected readonly existingSeriesNames = computed<string[]>(() =>
        this.tilesSetsSignal()
            .filter((tileSet) => tileSet.source === 'generated')
            .map((tileSet) => tileSet.name),
    );

    protected readonly immutableSeriesNames = computed<string[]>(() =>
        this.tilesSetsSignal()
            .filter((tileSet) => tileSet.source !== 'generated')
            .map((tileSet) => tileSet.name),
    );

    private readonly errorLabels: Record<string, () => string> = {
        min: () => this.translate.instant('tool.tiles.random.radiusTooSmall'),
        max: () => this.translate.instant('tool.tiles.random.radiusTooLarge'),
        required: () => this.translate.instant('common.fieldRequired'),
        countTooSmall: () => this.translate.instant('tool.tiles.random.countTooSmall', { count: MIN_COUNT }),
        countNotInteger: () => this.translate.instant('tool.tiles.random.countNotInteger'),
        minGreaterThenMax: () => this.translate.instant('tool.tiles.random.maxRadiusLargerThanMin'),
        cannotNowOverrideOtherTilesSet: () => this.translate.instant('tool.tiles.random.cannotNowOverrideOtherTilesSet'),
        cannotOverrideTilesSet: () => this.translate.instant('tool.tiles.random.cannotOverrideTilesSet'),
    };

    private readonly formData = signal<RandomTileSetModel>({
        name: '',
        minRadius: null,
        maxRadius: null,
        count: null,
    });

    private editedTilesSet: GeneratedTilesSet | null = null;

    protected readonly form = form(this.formData, (schemaPath) => {
        required(schemaPath.name);
        validate(schemaPath.name, ({ value }) => (value().length > 0 && value().trim() === '' ? { kind: 'required' } : null));
        validate(schemaPath.name, ({ value }) => {
            if (this.immutableSeriesNames().includes(value())) {
                return { kind: 'cannotOverrideTilesSet' };
            }

            return null;
        });
        validate(schemaPath.name, ({ value }) => {
            if (this.editedTilesSet) {
                const nameAlreadyUsed = this.existingSeriesNames().some((name) => name === value() && name !== this.editedTilesSet!.name);

                if (nameAlreadyUsed) {
                    return { kind: 'cannotNowOverrideOtherTilesSet' };
                }
            }

            return null;
        });

        required(schemaPath.minRadius);
        min(schemaPath.minRadius, MIN_RADIUS);
        max(schemaPath.minRadius, () => this.maxRadius());

        required(schemaPath.maxRadius);
        min(schemaPath.maxRadius, MIN_RADIUS);
        max(schemaPath.maxRadius, () => this.maxRadius());
        validate(schemaPath.maxRadius, ({ value, valueOf }) => {
            if (Number(value()) < Number(valueOf(schemaPath.minRadius))) {
                return { kind: 'minGreaterThenMax' };
            }

            return null;
        });

        required(schemaPath.count);
        min(schemaPath.count, MIN_COUNT, { error: { kind: 'countTooSmall' } });
        validate(schemaPath.count, ({ value }) => {
            const count = value();
            return count !== null && !Number.isInteger(count) ? { kind: 'countNotInteger' } : null;
        });
    });

    public ngOnInit(): void {
        const tileSetId = this.route.snapshot.paramMap.get('id');
        if (tileSetId) {
            this.initFormForEditedTilesSet(tileSetId);
        }
    }

    private initFormForEditedTilesSet(tileSetId: string): void {
        const tilesSet = this.tilesSetsSignal().find((s) => s.id === tileSetId);
        if (tilesSet && this.isGeneratedTilesSet(tilesSet)) {
            this.editedTilesSet = tilesSet;
            this.formData.set({
                name: tilesSet.name,
                count: tilesSet.tiles.length,
                minRadius: tilesSet.minRadius,
                maxRadius: tilesSet.maxRadius,
            });
        }
    }

    protected getFieldErrorLabel(field: FieldState<unknown>): string | null {
        return FormHelper.getFieldErrorLabel(field, this.errorLabels);
    }

    protected trySaveTileSet(): void {
        submit(this.form, async () => {
            const editedTileSetId = this.getIdOfEditedTilesSet();
            if (editedTileSetId) {
                this.openWarningDialog().subscribe(async (result) => {
                    if (result) {
                        await this.saveTileSet(editedTileSetId);
                    }
                });
            } else {
                await this.saveTileSet(null);
            }
        });
    }

    private getIdOfEditedTilesSet(): string | null {
        const { name } = this.formData();
        return this.editedTilesSet?.id ?? this.getTileSetByName(name)?.id ?? null;
    }

    private getTileSetByName(name: string): GeneratedTilesSet | null {
        if (this.existingSeriesNames().includes(name)) {
            return this.tilesSetsSignal()
                .filter((tileSet) => this.isGeneratedTilesSet(tileSet))
                .find((tilesSet) => tilesSet.name === name)!;
        }

        return null;
    }

    private async saveTileSet(originalId: string | null): Promise<void> {
        this.snackBar.open(this.translate.instant('tool.tiles.random.tilesSeriesGenerated'), this.translate.instant('common.ok'), {
            duration: 3000,
        });
        this.store.dispatch(
            MosaicProjectActions.tilesSetCommitted({
                tilesSet: await this.buildTileSet(originalId),
            }),
        );

        this.navigateToMenu();
    }

    private async buildTileSet(originalId: string | null): Promise<GeneratedTilesSet> {
        const { name, minRadius, maxRadius, count } = this.formData();

        const min = Number(minRadius);
        const max = Number(maxRadius);
        const tileGenerator = new TileGenerator(await this.getImagePixelArray());

        return {
            id: originalId ?? crypto.randomUUID(),
            name,
            source: 'generated',
            tiles: tileGenerator.generateTileSet({ min, max }, Number(count)),
            minRadius: min,
            maxRadius: max,
        };
    }

    private async getImagePixelArray(): Promise<Uint8ClampedArray> {
        const imageSrc = this.store.selectSignal(selectMosaicImage)();
        return ImageHelper.getImageSrcPixelArray(imageSrc);
    }

    protected navigateToMenu(): void {
        this.router.navigate(['/tool/tray']);
    }

    private isGeneratedTilesSet(tilesSet: TilesSet): tilesSet is GeneratedTilesSet {
        return tilesSet.source === 'generated';
    }

    private openWarningDialog(): Observable<boolean> {
        const dialogData: DialogData = {
            title: this.translate.instant('common.warning'),
            message: this.translate.instant('tool.tiles.random.overrideTileSetWarning'),
        };

        return this.dialog.open(Dialog, { data: dialogData }).afterClosed();
    }
}
