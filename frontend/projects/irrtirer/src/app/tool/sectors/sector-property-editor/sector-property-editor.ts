import { Component, computed, DestroyRef, effect, inject, OnInit, Optional, signal, SkipSelf } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form, required, min, max, submit, validate, FieldState, FormField, SchemaPath } from '@angular/forms/signals';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS, MatError, MatFormField, MatFormFieldDefaultOptions, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { IdsFramedButton } from 'irr-design-system/action';
import { IdsError, IdsSuffix } from 'irr-design-system/form';
import { IdsNumberInput } from 'irr-design-system/number-input';
import { IdsTooltip } from 'irr-design-system/tooltip';
import { FormHelper } from '../../../core/helpers/form-helper/form-helper';
import { SectorTriangulationRequestModel } from '../../../core/models/api/api.models';
import { SectorSchema, SectorSchemaProperties } from '../../../core/models/mosaic-project.model';
import { TriangulationApi } from '../../../core/services/triangulation-api/triangulation-api';
import { MosaicProjectActions } from '../../../core/state/mosaic-project/mosaic-project.actions';
import { selectMosaicConfig, selectSectors } from '../../../core/state/mosaic-project/mosaic-project.selectors';
import { SectorsEventBus } from '../sectors-event-bus';
import { ExtendedPanel } from './extended-panel/extended-panel';

const DECIMAL_STEP: number = 0.1;
const MIN_SECTION_AREA: number = 0.1;
const MIN_SECTION_ANGLE: number = 10;
const MAX_SECTION_ANGLE: number = 40;
const MIN_TILE_RADIUS: number = 0;
const MIN_MAX_TILE_RADIUS: number = 0.1;
const MAX_TILE_RADIUS: number = 1000;
const MIN_TILES_MARGIN: number = 0;
const MIN_COUNT: number = 1;
const MIN_ITERATIONS: number = 0;

function applyCount(path: SchemaPath<number>, minValue: number, minErrorKind: string): void {
    required(path);
    min(path, minValue, { error: { kind: minErrorKind } });
    validate(path, ({ value }) => (Number.isInteger(value()) ? null : { kind: 'integer' }));
}

@Component({
    selector: 'app-sector-property-editor',
    providers: [
        {
            provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
            useFactory: (parentOptions: MatFormFieldDefaultOptions) => ({
                ...parentOptions,
                subscriptSizing: 'dynamic',
            }),
            deps: [[new Optional(), new SkipSelf(), MAT_FORM_FIELD_DEFAULT_OPTIONS]],
        },
    ],
    imports: [
        IdsFramedButton,
        MatFormField,
        MatLabel,
        MatError,
        MatInput,
        IdsTooltip,
        ExtendedPanel,
        TranslatePipe,
        FormField,
        IdsNumberInput,
        IdsError,
        IdsSuffix,
    ],
    template: `
        <div class="flex flex-row gap-2.5">
            <ids-framed-button class="flex-1" (clicked)="cancel()"> {{ 'common.cancel' | translate }} </ids-framed-button>
            <ids-framed-button class="flex-1" variant="accent" (clicked)="save()"> {{ 'common.confirm' | translate }} </ids-framed-button>
        </div>

        <div class="sector-property-form">
            <app-extended-panel [label]="translate.instant('tool.sectors.sectorProperty.sectorsSize')">
                <div class="form-group">
                    <ids-number-input
                        [formField]="form.sectionMaxArea"
                        [label]="'tool.sectors.sectorProperty.maxArea' | translate"
                        [step]="decimalStep"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.maxAreaHint')"
                        idsTooltipPosition="left"
                    >
                        <span idsSuffix>{{ 'common.cm2' | translate }}</span>
                        @if (getFieldErrorLabel(form.sectionMaxArea()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                    <ids-number-input
                        [formField]="form.sectionMinAngle"
                        [label]="'tool.sectors.sectorProperty.minAngle' | translate"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.minAngleHint')"
                        idsTooltipPosition="left"
                    >
                        <span idsSuffix>{{ 'common.degree' | translate }}</span>
                        @if (getFieldErrorLabel(form.sectionMinAngle()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                </div>
            </app-extended-panel>

            <app-extended-panel [label]="translate.instant('tool.sectors.sectorProperty.tilesLimitations')">
                <div class="form-group">
                    <ids-number-input
                        [formField]="form.minTileRadius"
                        [label]="'tool.sectors.sectorProperty.minRadius' | translate"
                        [step]="decimalStep"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.minRadiusHint')"
                        idsTooltipPosition="left"
                    >
                        <span idsSuffix>{{ 'common.cm' | translate }}</span>
                        @if (getFieldErrorLabel(form.minTileRadius()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                    <ids-number-input
                        [formField]="form.maxTileRadius"
                        [label]="'tool.sectors.sectorProperty.maxRadius' | translate"
                        [step]="decimalStep"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.maxRadiusHint')"
                        idsTooltipPosition="left"
                    >
                        <span idsSuffix>{{ 'common.cm' | translate }}</span>
                        @if (getFieldErrorLabel(form.maxTileRadius()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                    <ids-number-input
                        [formField]="form.tilesMargin"
                        [label]="'tool.sectors.sectorProperty.minMargin' | translate"
                        [step]="decimalStep"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.minMarginHint')"
                        idsTooltipPosition="left"
                    >
                        <span idsSuffix>{{ 'common.cm' | translate }}</span>
                        @if (getFieldErrorLabel(form.tilesMargin()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                </div>
            </app-extended-panel>

            <app-extended-panel [label]="translate.instant('tool.sectors.sectorProperty.populationParams')" [shouldBeOpen]="false">
                <div class="form-group">
                    <ids-number-input
                        [formField]="form.populationParams.initialPopulationSize"
                        [label]="'tool.sectors.sectorProperty.initialPopulationSize' | translate"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.initialPopulationSizeHint')"
                        idsTooltipPosition="left"
                    >
                        @if (getFieldErrorLabel(form.populationParams.initialPopulationSize()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                    <ids-number-input
                        [formField]="form.populationParams.populationSize"
                        [label]="'tool.sectors.sectorProperty.populationSize' | translate"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.populationSizeHint')"
                        idsTooltipPosition="left"
                    >
                        @if (getFieldErrorLabel(form.populationParams.populationSize()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                    <ids-number-input
                        [formField]="form.populationParams.iterationsCount"
                        [label]="'tool.sectors.sectorProperty.iterationsCount' | translate"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.iterationsCountHint')"
                        idsTooltipPosition="left"
                    >
                        @if (getFieldErrorLabel(form.populationParams.iterationsCount()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                    <ids-number-input
                        [formField]="form.populationParams.countOfTrianglePositionDraws"
                        [label]="'tool.sectors.sectorProperty.countOfTrianglePositionDraws' | translate"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.countOfTrianglePositionDrawsHint')"
                        idsTooltipPosition="left"
                    >
                        @if (getFieldErrorLabel(form.populationParams.countOfTrianglePositionDraws()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                    <ids-number-input
                        [formField]="form.populationParams.countOfTriesToInsertTile"
                        [label]="'tool.sectors.sectorProperty.countOfTriesToInsertTile' | translate"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.countOfTriesToInsertTileHint')"
                        idsTooltipPosition="left"
                    >
                        @if (getFieldErrorLabel(form.populationParams.countOfTriesToInsertTile()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                    <ids-number-input
                        [formField]="form.populationParams.countOfColorMatchingAttempts"
                        [label]="'tool.sectors.sectorProperty.countOfColorMatchingAttempts' | translate"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.countOfColorMatchingAttemptsHint')"
                        idsTooltipPosition="left"
                    >
                        @if (getFieldErrorLabel(form.populationParams.countOfColorMatchingAttempts()); as error) {
                            <ids-error>{{ error }}</ids-error>
                        }
                    </ids-number-input>
                </div>
            </app-extended-panel>

            <app-extended-panel [label]="translate.instant('tool.sectors.sectorProperty.evaluationParams')" [shouldBeOpen]="false">
                <div class="form-group">
                    <mat-form-field
                        class="density-3"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.singleSectionPopulationHint')"
                        idsTooltipPosition="left"
                    >
                        <mat-label>{{ 'tool.sectors.sectorProperty.singleSectionPopulation' | translate }}</mat-label>
                        <input matInput [formField]="form.evaluationParams.singleSectionPopulation" type="number" />
                        <mat-error>{{ getFieldErrorLabel(form.evaluationParams.singleSectionPopulation()) }}</mat-error>
                    </mat-form-field>
                    <mat-form-field
                        class="density-3"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.overlappingAreaOutsideSectorHint')"
                        idsTooltipPosition="left"
                    >
                        <mat-label>{{ 'tool.sectors.sectorProperty.overlappingAreaOutsideSector' | translate }}</mat-label>
                        <input matInput [formField]="form.evaluationParams.overlappingAreaOutsideSector" type="number" />
                        <mat-error>{{ getFieldErrorLabel(form.evaluationParams.overlappingAreaOutsideSector()) }}</mat-error>
                    </mat-form-field>
                    <mat-form-field
                        class="density-3"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.overlappingAreaOutsideSectorHint')"
                        idsTooltipPosition="left"
                    >
                        <mat-label>{{ 'tool.sectors.sectorProperty.additionalPopulationOfNeighboringSectors' | translate }}</mat-label>
                        <input matInput [formField]="form.evaluationParams.additionalPopulationOfNeighboringSectors" type="number" />
                        <mat-error>{{ getFieldErrorLabel(form.evaluationParams.additionalPopulationOfNeighboringSectors()) }}</mat-error>
                    </mat-form-field>
                    <mat-form-field
                        class="density-3"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.overlappingNotPopulatedSectionsHint')"
                        idsTooltipPosition="left"
                    >
                        <mat-label>{{ 'tool.sectors.sectorProperty.overlappingNotPopulatedSections' | translate }}</mat-label>
                        <input matInput [formField]="form.evaluationParams.overlappingNotPopulatedSections" type="number" />
                        <mat-error>{{ getFieldErrorLabel(form.evaluationParams.overlappingNotPopulatedSections()) }}</mat-error>
                    </mat-form-field>
                    <mat-form-field
                        class="density-3"
                        [idsTooltip]="translate.instant('tool.sectors.sectorProperty.tileColorMismatchHint')"
                        idsTooltipPosition="left"
                    >
                        <mat-label>{{ 'tool.sectors.sectorProperty.tileColorMismatch' | translate }}</mat-label>
                        <input matInput [formField]="form.evaluationParams.tileColorMismatch" type="number" />
                        <mat-error>{{ getFieldErrorLabel(form.evaluationParams.tileColorMismatch()) }}</mat-error>
                    </mat-form-field>
                </div>
            </app-extended-panel>
        </div>
    `,
    styleUrl: './sector-property-editor.scss',
})
export class SectorPropertyEditor implements OnInit {
    private sector!: SectorSchema;

    protected readonly decimalStep = DECIMAL_STEP;

    private readonly store = inject(Store);

    private readonly triangulationApi = inject(TriangulationApi);

    private readonly snackBar = inject(MatSnackBar);

    private readonly service = inject(SectorsEventBus);

    protected readonly translate = inject(TranslateService);

    private readonly route = inject(ActivatedRoute);

    private readonly router = inject(Router);

    private readonly destroyRef = inject(DestroyRef);

    private readonly errorLabels: Record<string, () => string> = {
        required: () => this.translate.instant('common.fieldRequired'),
        sectionMaxAreaMin: () => this.translate.instant('common.validation.min', { min: MIN_SECTION_AREA }),
        sectionMinAngleRange: () => this.translate.instant('common.validation.range', { min: MIN_SECTION_ANGLE, max: MAX_SECTION_ANGLE }),
        minTileRadiusMin: () => this.translate.instant('common.validation.min', { min: MIN_TILE_RADIUS }),
        maxTileRadiusMin: () => this.translate.instant('common.validation.min', { min: MIN_MAX_TILE_RADIUS }),
        tileRadiusMax: () => this.translate.instant('common.validation.max', { max: this.maxTileRadius() }),
        minRadiusAboveMax: () => this.translate.instant('tool.sectors.sectorProperty.minRadiusAboveMax'),
        tilesMarginMin: () => this.translate.instant('common.validation.min', { min: MIN_TILES_MARGIN }),
        countMin: () => this.translate.instant('common.validation.min', { min: MIN_COUNT }),
        iterationsMin: () => this.translate.instant('common.validation.min', { min: MIN_ITERATIONS }),
        integer: () => this.translate.instant('common.validation.integer'),
    };

    private readonly mosaicConfig = this.store.selectSignal(selectMosaicConfig);

    private readonly maxTileRadius = computed<number>(() => {
        const mosaicWidth = this.mosaicConfig()?.mosaicWidth;
        return mosaicWidth ? Math.min(MAX_TILE_RADIUS, mosaicWidth / 2) : MAX_TILE_RADIUS;
    });

    private readonly formData = signal<SectorSchemaProperties>({
        sectionMaxArea: 0,
        sectionMinAngle: 0,
        minTileRadius: 0,
        maxTileRadius: 0,
        tilesMargin: 0,
        populationParams: {
            initialPopulationSize: 0,
            countOfTriesToInsertTile: 0,
            countOfTrianglePositionDraws: 0,
            countOfColorMatchingAttempts: 0,
            iterationsCount: 0,
            populationSize: 0,
        },
        evaluationParams: {
            singleSectionPopulation: 0,
            overlappingAreaOutsideSector: 0,
            additionalPopulationOfNeighboringSectors: 0,
            overlappingNotPopulatedSections: 0,
            tileColorMismatch: 0,
        },
    });

    protected readonly form = form(this.formData, (schemaPath) => {
        required(schemaPath.sectionMaxArea);
        min(schemaPath.sectionMaxArea, MIN_SECTION_AREA, { error: { kind: 'sectionMaxAreaMin' } });

        required(schemaPath.sectionMinAngle);
        min(schemaPath.sectionMinAngle, MIN_SECTION_ANGLE, { error: { kind: 'sectionMinAngleRange' } });
        max(schemaPath.sectionMinAngle, MAX_SECTION_ANGLE, { error: { kind: 'sectionMinAngleRange' } });

        required(schemaPath.minTileRadius);
        min(schemaPath.minTileRadius, MIN_TILE_RADIUS, { error: { kind: 'minTileRadiusMin' } });
        max(schemaPath.minTileRadius, () => this.maxTileRadius(), { error: { kind: 'tileRadiusMax' } });

        required(schemaPath.maxTileRadius);
        min(schemaPath.maxTileRadius, MIN_MAX_TILE_RADIUS, { error: { kind: 'maxTileRadiusMin' } });
        max(schemaPath.maxTileRadius, () => this.maxTileRadius(), { error: { kind: 'tileRadiusMax' } });
        validate(schemaPath.maxTileRadius, ({ value, valueOf }) =>
            value() < valueOf(schemaPath.minTileRadius) ? { kind: 'minRadiusAboveMax' } : null,
        );

        required(schemaPath.tilesMargin);
        min(schemaPath.tilesMargin, MIN_TILES_MARGIN, { error: { kind: 'tilesMarginMin' } });

        applyCount(schemaPath.populationParams.initialPopulationSize, MIN_COUNT, 'countMin');
        applyCount(schemaPath.populationParams.populationSize, MIN_COUNT, 'countMin');
        applyCount(schemaPath.populationParams.iterationsCount, MIN_ITERATIONS, 'iterationsMin');
        applyCount(schemaPath.populationParams.countOfTrianglePositionDraws, MIN_COUNT, 'countMin');
        applyCount(schemaPath.populationParams.countOfTriesToInsertTile, MIN_COUNT, 'countMin');
        applyCount(schemaPath.populationParams.countOfColorMatchingAttempts, MIN_COUNT, 'countMin');

        required(schemaPath.evaluationParams.singleSectionPopulation);
        required(schemaPath.evaluationParams.overlappingAreaOutsideSector);
        required(schemaPath.evaluationParams.additionalPopulationOfNeighboringSectors);
        required(schemaPath.evaluationParams.overlappingNotPopulatedSections);
        required(schemaPath.evaluationParams.tileColorMismatch);
    });

    public ngOnInit(): void {
        this.prepareSector();
    }

    protected readonly triangulationMeshEffect = effect(() => {
        if (!this.form.sectionMaxArea().valid() || !this.form.sectionMinAngle().valid()) {
            return;
        }

        const sectorTriangulationRequestData: SectorTriangulationRequestModel = {
            polygonVertices: this.sector.vertices,
            sectionMaxArea: this.form.sectionMaxArea().value(),
            sectionMinAngle: this.form.sectionMinAngle().value(),
        };

        this.triangulationApi
            .getPolygonTriangulationMesh(sectorTriangulationRequestData)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: (mesh) =>
                    this.service.emitEditedSectorProperty({
                        sector: this.sector,
                        mesh: mesh.triangles,
                        contour: mesh.contour,
                    }),
                error: () => this.showPolygonTriangulationError(),
            });
    });

    private prepareSector(): void {
        const sectorId = this.route.snapshot.paramMap.get('id');
        if (sectorId) {
            this.sector = this.store
                .selectSignal(selectSectors)()
                .find((s) => s.id === sectorId)!;

            const properties = this.sector.properties;
            this.formData.set({
                ...properties,
                populationParams: { ...properties.populationParams },
                evaluationParams: { ...properties.evaluationParams },
            });
        }
    }

    private navigateToSectorList(): void {
        this.router.navigate([`/tool/sectors`]);
    }

    protected cancel(): void {
        this.service.emitEditedSectorProperty(null);
        this.navigateToSectorList();
    }

    protected getFieldErrorLabel(field: FieldState<unknown>): string | null {
        return FormHelper.getFieldErrorLabel(field, this.errorLabels);
    }

    protected save(): void {
        submit(this.form, async () => {
            const properties: SectorSchemaProperties = this.formData();

            this.store.dispatch(MosaicProjectActions.sectorModified({ modifiedSector: { ...this.sector, properties } }));
            this.service.emitEditedSectorProperty(null);
            this.navigateToSectorList();
        });
    }

    private showPolygonTriangulationError(): void {
        this.snackBar.open(this.translate.instant('tool.sectors.sectorProperty.errorOnSectorMeshRequesting'), this.translate.instant('common.ok'), {
            duration: 2000,
        });
    }
}
