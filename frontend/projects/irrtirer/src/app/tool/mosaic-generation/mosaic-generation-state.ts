import { Service } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { InitMosaicGenerationRequestModel, SectorTriangulationMeshPartsModel } from '../../core/models/api/api.models';
import { MosaicConfig, SectorSchema } from '../../core/models/mosaic-project.model';
import { ClosedContourObject } from '../../shared/canvas-objects/closed-contour-object';
import { TriangulatedContourObject } from '../../shared/canvas-objects/triangulated-contour-object';
import { GeneratedSectorModel, GeneratedTileModel } from './mosaic-generation.interface';
import { GenerationProgress, GenerationSummary } from './progress-info/progress-info.interface';

const SECTORS_BASE_ORDER: number = 10;

@Service()
export class MosaicGenerationState {
    private readonly sectorsInfo = new Map<string, GeneratedSectorModel>();

    private readonly sectorsSub = new BehaviorSubject<GeneratedSectorModel[]>([]);

    public readonly sectors$: Observable<GeneratedSectorModel[]> = this.sectorsSub.asObservable();

    public buildInitMosaicRequest(config: MosaicConfig, sectorsSchemas: SectorSchema[]): InitMosaicGenerationRequestModel {
        return {
            base64Image: config.base64Image,
            mosaicWidth: config.mosaicWidth,
            sectorsGenerationParams: sectorsSchemas.map((sector) => ({
                id: sector.id,
                tileMargin: sector.properties.tilesMargin,
                tileMinRadius: sector.properties.minTileRadius,
                tileMaxRadius: sector.properties.maxTileRadius,
                triangulationData: {
                    polygonVertices: sector.vertices,
                    sectionMaxArea: sector.properties.sectionMaxArea,
                    sectionMinAngle: sector.properties.sectionMinAngle,
                },
                evaluationParams: sector.properties.evaluationParams,
                populationParams: sector.properties.populationParams,
            })),
        };
    }

    public initGeneratedSectorsData(sectorsSchemas: SectorSchema[]): void {
        this.sectorsInfo.clear();

        sectorsSchemas.forEach((schema, index) => {
            const contour = new ClosedContourObject([...schema.vertices], schema.color, SECTORS_BASE_ORDER + index);
            this.sectorsInfo.set(schema.id, new GeneratedSectorModel(schema, [contour]));
        });

        this.sectorsSub.next(this.getSectors());
    }

    public setSectorsMeshes(sectorsMeshes: SectorTriangulationMeshPartsModel[]): void {
        sectorsMeshes.forEach(({ sectorId, parts }, index) => {
            const sector = this.getSectorById(sectorId);
            sector.countOfSections = parts.flatMap((part) => part.triangles).length;
            sector.visualObjects = parts.map(
                (part) => new TriangulatedContourObject(part.triangles, part.contour, sector.schema.color, SECTORS_BASE_ORDER + index),
            );
        });

        this.sectorsSub.next(this.getSectors());
    }

    public addSectionTilesObjects(sectorId: string, sectionTiles: GeneratedTileModel[]): void {
        const sector = this.sectorsInfo.get(sectorId)!;
        sector.addSection({ tiles: sectionTiles });
    }

    public hasTiles(): boolean {
        return this.getGenerationSummary().tileCount > 0;
    }

    public getGenerationProgress(currentSectorId: string): GenerationProgress {
        const sectors = this.getSectors();
        const currentSector = this.getSectorById(currentSectorId);
        const allSections = sectors.reduce((sum, sector) => sum + sector.countOfSections, 0);
        const generatedSections = sectors.reduce((sum, sector) => sum + sector.sections.length, 0);
        const generationOrder = [...sectors].reverse();

        return {
            type: 'progress',
            sectorName: currentSector.schema.name,
            sectorNumber: generationOrder.indexOf(currentSector) + 1,
            sectorCount: sectors.length,
            fraction: generatedSections / allSections,
        };
    }

    public getGenerationSummary(): GenerationSummary {
        const sectors = this.getSectors().filter((sector) => sector.sections.length > 0);
        const tileCount = sectors.flatMap((sector) => sector.sections).reduce((sum, section) => sum + section.tiles.length, 0);

        return { tileCount, sectorCount: sectors.length };
    }

    public getSectorById(sectorId: string): GeneratedSectorModel {
        return this.sectorsInfo.get(sectorId)!;
    }

    public getSectors(): GeneratedSectorModel[] {
        return Array.from(this.sectorsInfo.values());
    }
}
