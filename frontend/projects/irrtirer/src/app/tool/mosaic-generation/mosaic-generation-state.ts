import { Service } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { InitMosaicGenerationRequestModel, SectorTriangulationMeshPartsModel } from '../../core/models/api/api.models';
import { Size } from '../../core/models/math/size.interface';
import { SectorSchema } from '../../core/models/mosaic-project.model';
import { GeneratedSectorModel, GeneratedTileModel } from './mosaic-generation.interface';
import { GenerationProgress, GenerationSummary } from './progress-info/progress-info.interface';

@Service({ autoProvided: false })
export class MosaicGenerationState {
    private readonly sectorsInfo = new Map<string, GeneratedSectorModel>();

    private readonly sectorsSub = new BehaviorSubject<GeneratedSectorModel[]>([]);

    public readonly sectors$: Observable<GeneratedSectorModel[]> = this.sectorsSub.asObservable();

    public buildInitMosaicRequest(base64Image: string, mosaicSize: Size, sectorsSchemas: SectorSchema[]): InitMosaicGenerationRequestModel {
        return {
            base64Image: base64Image,
            mosaicWidth: mosaicSize.width,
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
        for (const sectorSchema of sectorsSchemas) {
            this.sectorsInfo.set(sectorSchema.id, new GeneratedSectorModel(sectorSchema));
        }

        this.sectorsSub.next(Array.from(this.sectorsInfo.values()));
    }

    public fillSectorsGenerationInfo(sectorsTriangulations: SectorTriangulationMeshPartsModel[]): void {
        for (const sectorTriangulation of sectorsTriangulations) {
            const generatedSector = this.sectorsInfo.get(sectorTriangulation.sectorId)!;
            generatedSector.countOfSections = sectorTriangulation.parts.flatMap((x) => x.triangles).length;
        }

        this.sectorsSub.next(Array.from(this.sectorsInfo.values()));
    }

    public addSectionTilesObjects(sectorId: string, sectionTiles: GeneratedTileModel[]): void {
        const sector = this.sectorsInfo.get(sectorId)!;
        sector.addSection({ tiles: sectionTiles });
    }

    public clearGeneratedTiles(): void {
        this.getSectors().forEach((sector) => sector.clearSections());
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
