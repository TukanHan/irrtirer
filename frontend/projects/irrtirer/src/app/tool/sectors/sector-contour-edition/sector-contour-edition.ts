import { CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { Component, computed, DestroyRef, effect, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FieldState, form, FormField, required } from '@angular/forms/signals';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Vector } from 'active-canvas';
import { IdsFlatButton, IdsFramedButton } from 'irr-design-system/action';
import { IdsColorInput } from 'irr-design-system/color-input';
import { IdsError } from 'irr-design-system/form';
import { IdsIcon } from 'irr-design-system/icon';
import { IdsSnackbar } from 'irr-design-system/snackbar';
import { IdsTextInput } from 'irr-design-system/text-input';
import { FormHelper } from '../../../core/helpers/form-helper/form-helper';
import { SectorSchema } from '../../../core/models/mosaic-project.model';
import { MosaicProjectActions } from '../../../core/state/mosaic-project/mosaic-project.actions';
import { selectSectors } from '../../../core/state/mosaic-project/mosaic-project.selectors';
import { nonUniqueValueValidator } from '../../../core/validators/unique-value.validator';
import { ListItem } from '../../../shared/list-item/list-item';
import { PanelHeader } from '../../../shared/panel-header/panel-header';
import { MovedVertex } from '../sectors-contours.interfaces';
import { SectorsEventBus } from '../sectors-event-bus';
import { polygonValidator } from './polygon.validator';

@Component({
    selector: 'app-sector-contour-edition',
    host: { class: 'flex flex-1 flex-col gap-5' },
    imports: [
        IdsFramedButton,
        IdsFlatButton,
        CdkDropList,
        CdkDrag,
        IdsTextInput,
        IdsError,
        IdsIcon,
        IdsColorInput,
        TranslatePipe,
        FormField,
        ListItem,
        PanelHeader,
    ],
    template: `
        <app-panel-header
            [title]="'tool.sectors.sectorContour.title' | translate"
            [description]="'tool.sectors.sectorContour.description' | translate"
        />

        <div class="flex flex-row gap-2.5">
            <ids-framed-button class="flex-1" (clicked)="cancel()"> {{ 'common.cancel' | translate }} </ids-framed-button>
            <ids-framed-button class="flex-1" variant="accent" (clicked)="save()"> {{ 'common.confirm' | translate }} </ids-framed-button>
        </div>

        <div class="flex flex-1 flex-col gap-4">
            <ids-text-input
                [formField]="form.name"
                [label]="'tool.sectors.sectorContour.sectorName' | translate"
                [placeholder]="'tool.sectors.sectorContour.sectorNamePlaceholder' | translate"
            >
                @if (getFieldErrorLabel(form.name()); as error) {
                    <ids-error>{{ error }}</ids-error>
                }
            </ids-text-input>

            <ids-color-input [label]="translate.instant('tool.sectors.sectorContour.sectorColor')" [formField]="form.color" />

            @if (form.vertices().value().length) {
                <div class="flex flex-col gap-2">
                    <span class="field-label">{{ 'tool.sectors.sectorContour.vertices' | translate }}</span>
                    <div cdkDropList class="flex flex-col gap-1.5" (cdkDropListDropped)="dropVertexBox($event)">
                        @for (vertex of form.vertices().value(); track vertex) {
                            <div cdkDrag (mousedown)="onBoxSelected(vertex)">
                                <app-list-item [selected]="vertex === selectedVertex()">
                                    {{ getVertexLabel(vertex) }}
                                    <ids-flat-button
                                        actions
                                        class="button-size-8 button-content-fg-muted"
                                        [ariaLabel]="'tool.sectors.sectorContour.removeVertex' | translate"
                                        (clicked)="removeVertex(vertex)"
                                    >
                                        <ids-icon class="icon-weight-400" name="close" />
                                    </ids-flat-button>
                                </app-list-item>
                            </div>
                        }
                    </div>
                </div>
            } @else {
                <div class="m-auto empty-state">{{ 'tool.sectors.sectorContour.addSectorVertices' | translate }}</div>
            }
        </div>
    `,
})
export class SectorContourEdition implements OnInit, OnDestroy {
    protected readonly selectedVertex = signal<Vector | null>(null);

    private readonly store = inject(Store);

    private readonly snackbar = inject(IdsSnackbar);

    private readonly sectorsEventBus = inject(SectorsEventBus);

    protected readonly translate = inject(TranslateService);

    private readonly route = inject(ActivatedRoute);

    private readonly router = inject(Router);

    private readonly destroyRef = inject(DestroyRef);

    private readonly existingSectors = this.store.selectSignal(selectSectors);

    private readonly errorLabels: Record<string, () => string> = {
        edgesIntersect: () => this.translate.instant('tool.sectors.sectorContour.linesCannotIntersecting'),
        tooFewVertices: () => this.translate.instant('tool.sectors.sectorContour.tooFewVertices'),
        nonUnique: () => this.translate.instant('tool.sectors.sectorContour.nameAlreadyInUse'),
        required: () => this.translate.instant('tool.sectors.sectorContour.nameRequired'),
    };

    private readonly formData = signal<SectorSchema>(SectorsEventBus.createNewSector());

    private readonly usedSectorNames = computed<string[]>(() =>
        this.existingSectors()
            .filter((s) => s.id !== this.formData().id)
            .map((s) => s.name),
    );

    protected readonly form = form<SectorSchema>(this.formData, (schemaPath) => {
        required(schemaPath.name);
        nonUniqueValueValidator(schemaPath.name, this.usedSectorNames);

        required(schemaPath.color);

        polygonValidator(schemaPath.vertices);
    });

    public ngOnInit(): void {
        this.prepareSector();
        this.subscribeOnCanvasClicked();
        this.subscribeOnVertexClicked();
        this.subscribeOnVertexMoved();
    }

    public ngOnDestroy(): void {
        this.sectorsEventBus.emitEditedSectorContour(null);
    }

    private subscribeOnCanvasClicked(): void {
        this.sectorsEventBus.canvasClicked$
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((vector) => this.addVertex(new Vector(vector.x, vector.y)));
    }

    private subscribeOnVertexClicked(): void {
        this.sectorsEventBus.vertexClicked$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((vertex) => this.selectedVertex.set(vertex));
    }

    private subscribeOnVertexMoved(): void {
        this.sectorsEventBus.vertexMoved$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((movedVertex) => this.moveVertex(movedVertex));
    }

    private prepareSector(): void {
        const sectorId = this.route.snapshot.paramMap.get('id');
        const sector = this.existingSectors().find((s) => s.id === sectorId);
        if (sector) {
            this.formData.set({
                ...sector,
                vertices: sector!.vertices.map((v) => new Vector(v.x, v.y)),
            });

            this.selectedVertex.set(this.formData().vertices[0]);
            this.sectorsEventBus.emitSectorOpened(sector);
        }
    }

    private addVertex(vertex: Vector): void {
        const vertices: Vector[] = [...this.form.vertices().value()];
        const indexOfSelectedVertex: number = vertices.indexOf(this.selectedVertex()!);
        vertices.splice(indexOfSelectedVertex + 1, 0, vertex);

        this.form.vertices().controlValue.set(vertices);
        this.selectedVertex.set(vertex);
    }

    private moveVertex({ previous, current }: MovedVertex): void {
        const vertices: Vector[] = this.form
            .vertices()
            .value()
            .map((vertex) => (vertex === previous ? current : vertex));

        this.form.vertices().controlValue.set(vertices);
        this.selectedVertex.set(current);
    }

    public removeVertex(vertex: Vector): void {
        const vertices: Vector[] = this.form
            .vertices()
            .value()
            .filter((x) => x !== vertex);

        this.form.vertices().controlValue.set(vertices);
        if (vertex === this.selectedVertex()) {
            this.resetSelectedVertex();
        }
    }

    protected navigateToSectorList(): void {
        this.router.navigate([`/tool/sectors`]);
    }

    protected cancel(): void {
        this.navigateToSectorList();
    }

    protected save(): void {
        if (this.form().valid()) {
            this.store.dispatch(MosaicProjectActions.sectorModified({ modifiedSector: this.formData() }));
            this.navigateToSectorList();
        } else {
            const errorMessage = this.showValidationError();
            if (errorMessage) {
                this.showWarning(errorMessage);
            }
        }
    }

    private showValidationError(): string | null {
        const errors = this.form().errorSummary();
        return FormHelper.getErrorLabel(errors, this.errorLabels);
    }

    protected getFieldErrorLabel(field: FieldState<unknown>): string | null {
        return FormHelper.getErrorLabel(field.errorSummary(), this.errorLabels);
    }

    private showWarning(message: string): void {
        this.snackbar.open(message, { variant: 'danger', persistent: false });
    }

    protected onBoxSelected(vertex: Vector): void {
        this.selectedVertex.set(vertex);
    }

    protected dropVertexBox(event: CdkDragDrop<string[]>): void {
        const vertices: Vector[] = this.form.vertices().value();
        moveItemInArray(vertices, event.previousIndex, event.currentIndex);
        this.form.vertices().controlValue.set(vertices);
    }

    protected getVertexLabel(vertex: Vector): string {
        return `(${vertex.x.toFixed(2)}, ${vertex.y.toFixed(2)})`;
    }

    private resetSelectedVertex(): void {
        const vertices: Vector[] = this.form.vertices().value();
        this.selectedVertex.set(vertices.at(-1) ?? null);
    }

    protected readonly onContourChangeEffect = effect(() => {
        this.sectorsEventBus.emitEditedSectorContour({
            sector: this.formData(),
            selectedVertex: this.selectedVertex(),
        });
    });
}
