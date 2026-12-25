import { AfterViewInit, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { outputToObservable, takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { first } from 'rxjs';
import { IActiveCanvas, CanvasObject, Vector } from 'active-canvas';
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

    private onEditedSectorChanged(sector: EditedSectorContour | null): void {
        this.activeCanvas.options.update((state) => ({
            ...state,
            isMovable: !sector,
        }));

        this.redrawSectors();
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
            if (sector.id === editedSector?.sector.id) {
                return new OpenedContourObject(
                    [...editedSector.sector.vertices],
                    editedSector.sector.vertices.indexOf(editedSector.selectedVertex),
                    editedSector.sector.color,
                );
            } else if (sectorWithTriangulationMesh?.mesh && sector.id === sectorWithTriangulationMesh.sector.id) {
                const triangles = sectorWithTriangulationMesh.mesh;
                const contour = sectorWithTriangulationMesh.contour!;
                return new TriangulatedContourObject(triangles, contour, sectorWithTriangulationMesh.sector.color);
            } else {
                const baseLineThickness = sector.id === selectedSectorOnList?.id ? 10 : 8;
                return new ClosedContourObject([...sector.vertices], sector.color, 10 + index, baseLineThickness);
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
            this.focusOnImage();
        }
    }

    private focusOnImage(): void {
        const zoom = CanvasToolkit.calculateZoomForImage(this.imageObject!.size, this.activeCanvas.viewport());
        this.activeCanvas.setViewport(zoom, Vector.zero);
    }
}
