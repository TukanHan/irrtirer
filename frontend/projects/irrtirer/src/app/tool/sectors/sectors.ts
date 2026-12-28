import { AfterViewInit, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { outputToObservable, takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { first } from 'rxjs';
import { Bounds, CanvasObject, IActiveCanvas } from 'active-canvas';
import { ArrayHelpers } from '../../core/helpers/array-helpers';
import { SectorSchema } from '../../core/models/mosaic-project.model';
import { selectMosaicConfig, selectSectors } from '../../core/state/mosaic-project/mosaic-project.selectors';
import { ClosedContourObject } from '../../shared/canvas-objects/closed-contour-object';
import { ImageObject } from '../../shared/canvas-objects/image-object';
import { OpenedContourObject } from '../../shared/canvas-objects/opened-contour-object';
import { TriangulatedContourObject } from '../../shared/canvas-objects/triangulated-contour-object';
import { CanvasAction } from '../canvas-actions/canvas-action.interface';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView, ToolViewInitSetting } from '../tool-view.interface';
import { EditedSectorContour, EditedSectorWithTriangulationMesh } from './sectors-contours.interfaces';
import { SectorsEventBus } from './sectors-event-bus';

const OPENED_SECTOR_AREA_RATIO = 1.5;

@Component({
    selector: 'app-sectors',
    imports: [RouterOutlet],
    providers: [SectorsEventBus],
    template: `<router-outlet />`,
    host: { class: 'flex flex-col min-h-full' },
})
export class Sectors implements OnInit, AfterViewInit, ToolView {
    private readonly store = inject(Store);

    private readonly service = inject(SectorsEventBus);

    private readonly destroyRef = inject(DestroyRef);

    private readonly canvasToolkit = inject(CanvasToolkit);

    protected readonly sectorForContourEdition = toSignal<EditedSectorContour | null>(this.service.sectorForContourEdition$, { requireSync: true });

    protected readonly sectorForPropertyEdition = toSignal<EditedSectorWithTriangulationMesh | null>(this.service.sectorForPropertyEdition$, {
        requireSync: true,
    });

    private activeCanvas!: IActiveCanvas;

    private visualElements: CanvasObject[] = [];

    private editedContour: OpenedContourObject | null = null;

    private imageObject?: ImageObject;

    protected readonly canvasActions: CanvasAction[] = [
        {
            iconName: 'crop',
            visibility: signal('enabled'),
            tooltipKey: 'tool.ribbon.takeSnapshot',
            onClick: () => this.canvasToolkit.openTakeSnapshotDialog(this.activeCanvas, 'sectors_snapshot.png'),
        },
        {
            iconName: 'recenter',
            visibility: signal('enabled'),
            tooltipKey: 'tool.ribbon.focusOnImage',
            onClick: () => this.focusOnImage(),
        },
    ];

    public ngOnInit(): void {
        this.service.emitEditedSectorContour(null);
        this.service.emitEditedSectorProperty(null);
    }

    public ngAfterViewInit(): void {
        this.subscribeOnEditedSectorChange();
        this.subscribeOnEditedSectorPropertiesChange();
        this.subscribeOnSectorListChange();

        outputToObservable(this.activeCanvas.clicked)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((click) => this.service.emitCanvasClicked(click));
    }

    private subscribeOnEditedSectorChange(): void {
        this.service.sectorForContourEdition$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((s) => this.onEditedSectorChanged(s));
    }

    private subscribeOnEditedSectorPropertiesChange(): void {
        this.service.sectorForPropertyEdition$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.redrawSectors());
    }

    private subscribeOnSectorListChange(): void {
        this.service.sectorListChange$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.redrawSectors());
    }

    private subscribeOnSectorOpened(): void {
        this.service.sectorOpened$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((sector) => this.travelToSector(sector));
    }

    private travelToSector({ vertices }: SectorSchema): void {
        this.activeCanvas.showArea(Bounds.ofPoints(vertices).scaledBy(OPENED_SECTOR_AREA_RATIO));
    }

    private onEditedSectorChanged(editedSector: EditedSectorContour | null): void {
        if (!editedSector) {
            this.finishContourEdition();
        } else if (!this.editedContour) {
            this.startContourEdition(editedSector);
        } else {
            this.editedContour.setVertices(editedSector.sector.vertices);
            this.editedContour.selectVertex(editedSector.selectedVertex);
            this.editedContour.setColor(editedSector.sector.color);
        }
    }

    private startContourEdition({ sector, selectedVertex }: EditedSectorContour): void {
        this.editedContour = new OpenedContourObject(sector.vertices, selectedVertex, sector.color, (vertex) =>
            this.service.emitVertexClicked(vertex),
        );
        this.setCanvasClickable(true);
        this.redrawSectors();
    }

    private finishContourEdition(): void {
        this.editedContour = null;
        this.setCanvasClickable(false);
        this.redrawSectors();
    }

    private setCanvasClickable(isClickable: boolean): void {
        this.activeCanvas.options.update((options) => ({ ...options, isClickable }));
    }

    private redrawSectors(): void {
        if (!this.imageObject) {
            return;
        }

        this.visualElements.forEach((visualElem) => visualElem.removeObject());
        this.visualElements = this.prepareSectorsContours();

        for (const object of this.visualElements) {
            this.activeCanvas.addCanvasObject(object);
        }
    }

    private prepareSectorsContours(): CanvasObject[] {
        const editedSectorContour = this.sectorForContourEdition();
        const sectorWithTriangulationMesh = this.sectorForPropertyEdition();
        let selectedSectorOnList: SectorSchema | undefined;

        let sectors: SectorSchema[] = this.store.selectSignal(selectSectors)();
        if (editedSectorContour) {
            sectors = ArrayHelpers.addOrUpdate([...sectors], editedSectorContour.sector, (x) => x.id === editedSectorContour.sector.id);
        } else {
            this.service.sectorListChange$.pipe(first()).subscribe((event) => {
                selectedSectorOnList = event?.selectedSector;
            });
        }

        return this.mapSectorsToContours(sectors, editedSectorContour, sectorWithTriangulationMesh, selectedSectorOnList);
    }

    private mapSectorsToContours(
        sectors: SectorSchema[],
        editedSector: EditedSectorContour | null,
        sectorWithTriangulationMesh: EditedSectorWithTriangulationMesh | null,
        selectedSectorOnList?: SectorSchema,
    ): CanvasObject[] {
        return sectors.map((sector, index) => {
            if (this.editedContour && sector.id === editedSector?.sector.id) {
                return this.editedContour;
            } else if (sectorWithTriangulationMesh?.mesh && sector.id === sectorWithTriangulationMesh.sector.id) {
                const triangles = sectorWithTriangulationMesh.mesh;
                const contour = sectorWithTriangulationMesh.contour!;
                return new TriangulatedContourObject(triangles, contour, sectorWithTriangulationMesh.sector.color);
            } else {
                const lineThickness = sector.id === selectedSectorOnList?.id ? 10 : 8;
                return new ClosedContourObject([...sector.vertices], sector.color, 10 + index, lineThickness);
            }
        });
    }

    public sectionEntered(activeCanvas: IActiveCanvas, shouldFocusOnObject: boolean): ToolViewInitSetting {
        this.activeCanvas = activeCanvas;

        this.drawScene(shouldFocusOnObject);

        return { canvasActions: this.canvasActions };
    }

    private async drawScene(shouldFocusOnObject: boolean): Promise<void> {
        const mosaicConfig = this.store.selectSignal(selectMosaicConfig)()!;
        const imageObject = await CanvasToolkit.createImageObject(mosaicConfig);
        if (this.destroyRef.destroyed) {
            return;
        }

        this.imageObject = imageObject;
        this.activeCanvas.removeObjects();
        this.activeCanvas.addCanvasObject(imageObject);
        this.redrawSectors();

        if (shouldFocusOnObject) {
            this.activeCanvas.showArea(imageObject.getBounds(), 'instant');
        }

        this.subscribeOnSectorOpened();
    }

    private focusOnImage(): void {
        this.activeCanvas.showArea(this.imageObject!.getBounds());
    }
}
