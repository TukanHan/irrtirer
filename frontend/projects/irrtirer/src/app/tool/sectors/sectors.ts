import { AfterViewInit, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { outputToObservable, takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { distinctUntilChanged, map } from 'rxjs';
import { Bounds, CanvasApi, CanvasObject } from 'active-canvas';
import { SectorSchema } from '../../core/models/mosaic-project.model';
import { selectMosaicConfig, selectSectors } from '../../core/state/mosaic-project/mosaic-project.selectors';
import { ClosedContourObject } from '../../shared/canvas-objects/contour/closed-contour-object';
import { TriangulatedContourObject } from '../../shared/canvas-objects/contour/triangulated-contour-object';
import { ImageObject } from '../../shared/canvas-objects/image-object';
import { Layer } from '../../shared/canvas-objects/layer';
import { CanvasAction } from '../canvas-actions/canvas-action.interface';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView, ToolViewInitSetting } from '../tool-view.interface';
import { EditedContour } from './edited-contour';
import { EditedSectorContour, EditedSectorWithTriangulationMesh, SectorListChangeEvent } from './sectors-contours.interfaces';
import { SectorsEventBus } from './sectors-event-bus';

const SHOWN_SECTOR_AREA_RATIO = 1.5;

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

    private readonly sectorList = toSignal<SectorListChangeEvent | null>(this.service.sectorListChange$, { requireSync: true });

    private activeCanvas!: CanvasApi;

    private visualElements: CanvasObject[] = [];

    private readonly contourObjects = new Map<string, ClosedContourObject>();

    private editedContour: EditedContour | null = null;

    private imageObject?: ImageObject;

    protected readonly canvasActions: CanvasAction[] = [
        {
            iconName: 'crop',
            visibility: signal('enabled'),
            tooltipKey: 'tool.ribbon.takeSnapshot',
            onClick: () => this.canvasToolkit.openTakeSnapshotDialog(this.activeCanvas, 'sectors_snapshot.png'),
        },
    ];

    public ngOnInit(): void {
        this.service.emitEditedSectorContour(null);
        this.service.emitEditedSectorProperty(null);
    }

    public ngAfterViewInit(): void {
        this.subscribeOnEditedSectorChange();
        this.subscribeOnEditedSectorPropertiesChange();
        this.subscribeOnSectorsChange();
        this.subscribeOnSectorListVisibilityChange();
        this.subscribeOnSelectedSectorChange();

        outputToObservable(this.activeCanvas.clicked)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((click) => this.service.emitCanvasClicked(click));

        outputToObservable(this.activeCanvas.hovered)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((point) => this.editedContour?.setPointToInsert(point));
    }

    private subscribeOnEditedSectorChange(): void {
        this.service.sectorForContourEdition$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((s) => this.onEditedSectorChanged(s));
    }

    private subscribeOnEditedSectorPropertiesChange(): void {
        this.service.sectorForPropertyEdition$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.redrawSectors());
    }

    private subscribeOnSectorsChange(): void {
        this.store
            .select(selectSectors)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.redrawSectors());
    }

    private subscribeOnSectorListVisibilityChange(): void {
        this.service.sectorListChange$
            .pipe(
                map((sectorList) => sectorList !== null),
                distinctUntilChanged(),
                takeUntilDestroyed(this.destroyRef),
            )
            .subscribe(() => this.redrawSectors());
    }

    private subscribeOnSelectedSectorChange(): void {
        this.service.sectorListChange$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.markSelectedSector());
    }

    private subscribeOnSectorOpened(): void {
        this.service.sectorOpened$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((sector) => this.travelToSector(sector));
    }

    private subscribeOnSectorSelectedOnList(): void {
        this.service.sectorSelectedOnList$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((sector) => this.travelToSector(sector));
    }

    private travelToSector({ vertices }: SectorSchema): void {
        this.activeCanvas.showArea(Bounds.ofPoints(vertices).scaledBy(SHOWN_SECTOR_AREA_RATIO));
    }

    private onEditedSectorChanged(editedSector: EditedSectorContour | null): void {
        if (!editedSector) {
            this.finishContourEdition();
        } else if (!this.editedContour) {
            this.startContourEdition(editedSector);
        } else {
            this.editedContour.update(editedSector);
        }
    }

    private startContourEdition(editedSector: EditedSectorContour): void {
        this.editedContour = new EditedContour(
            editedSector,
            (vertex) => this.service.emitVertexClicked(vertex),
            (movedVertex) => this.service.emitVertexMoved(movedVertex),
        );
        this.setPointPicking(true);
        this.redrawSectors();
    }

    private finishContourEdition(): void {
        this.editedContour?.remove();
        this.editedContour = null;
        this.setPointPicking(false);
        this.redrawSectors();
    }

    private setPointPicking(isPickingPoint: boolean): void {
        this.activeCanvas.options.update((options) => ({ ...options, isPickingPoint }));
    }

    private redrawSectors(): void {
        if (!this.imageObject) {
            return;
        }

        this.visualElements.forEach((visualElem) => visualElem.removeObject());
        this.visualElements = [];
        this.contourObjects.clear();
        this.drawSectorsContours();
        this.markSelectedSector();
        this.editedContour?.addTo(this.activeCanvas);
    }

    private markSelectedSector(): void {
        const selectedSectorId = this.sectorList()?.selectedSector?.id;
        this.contourObjects.forEach((contourObject, sectorId) => contourObject.setSelected(sectorId === selectedSectorId));
    }

    private drawSectorsContours(): void {
        const editedSectorContour = this.sectorForContourEdition();
        const sectorWithTriangulationMesh = this.sectorForPropertyEdition();
        const sectors = this.store
            .selectSignal(selectSectors)()
            .filter(({ id }) => id !== editedSectorContour?.sector.id);

        sectors.forEach((sector) => this.drawSectorContour(sector, sectorWithTriangulationMesh));
    }

    private drawSectorContour(sector: SectorSchema, sectorWithTriangulationMesh: EditedSectorWithTriangulationMesh | null): void {
        if (sectorWithTriangulationMesh?.mesh && sector.id === sectorWithTriangulationMesh.sector.id) {
            const { mesh, contour, sector: editedSector } = sectorWithTriangulationMesh;
            this.addVisualElement(new TriangulatedContourObject(mesh, contour!, editedSector.color), Layer.EditedSector);
        } else {
            const contourObject = this.createContour(sector);
            this.contourObjects.set(sector.id, contourObject);
            this.addVisualElement(contourObject, Layer.Sectors);
        }
    }

    private createContour(sector: SectorSchema): ClosedContourObject {
        const onClicked = this.sectorList() ? () => this.service.emitSectorClicked(sector) : null;

        return new ClosedContourObject([...sector.vertices], sector.color, onClicked, sector.name);
    }

    private addVisualElement(object: CanvasObject, layer: Layer): void {
        this.visualElements.push(object);
        this.activeCanvas.addCanvasObject(object, layer);
    }

    public sectionEntered(activeCanvas: CanvasApi, shouldFocusOnObject: boolean): ToolViewInitSetting {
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
        this.activeCanvas.addCanvasObject(imageObject, Layer.Image);
        this.redrawSectors();

        if (shouldFocusOnObject) {
            this.activeCanvas.showArea(imageObject.getBounds(), 'instant');
        }

        this.subscribeOnSectorOpened();
        this.subscribeOnSectorSelectedOnList();
    }
}
