import { Vector } from 'active-canvas';
import { Triangle } from '../math/triangle.model';
import { EvaluationParams } from './evaluation-params.interface';
import { PopulationParams } from './population-params.interface';

export class SectorTriangulationMeshPartsModel {
    public readonly sectorId!: string;
    public readonly parts!: SectorTriangulationMeshModel[];

    public static restore(obj: SectorTriangulationMeshPartsModel): void {
        obj.parts.forEach((part) => SectorTriangulationMeshModel.restore(part));
    }
}

export class SectorTriangulationMeshModel {
    public readonly triangles!: Triangle[];
    public readonly contour!: Vector[];

    public static restore(obj: SectorTriangulationMeshModel): void {
        obj.triangles.forEach((triangle) => Triangle.restore(triangle));
    }
}

export interface InitMosaicGenerationRequestModel {
    base64Image: string;
    mosaicWidth: number;
    sectorsGenerationParams: SectorGenerationParams[];
}

export interface SectorGenerationParams {
    id: string;
    tileMinRadius: number;
    tileMaxRadius: number;
    tileMargin: number;
    triangulationData: SectorTriangulationRequestModel;
    evaluationParams: EvaluationParams;
    populationParams: PopulationParams;
}

export interface SectorTriangulationRequestModel {
    polygonVertices: Vector[];
    sectionMaxArea: number;
    sectionMinAngle: number;
}

export interface TileRequestModel {
    id: string;
    color: string;
    vertices: Vector[];
}

export class SectionGenerationResult {
    public readonly sectorId!: string;
    public readonly tilesTransforms!: TileTransformResult[];
}

export class TileTransformResult {
    public readonly tileId!: string;
    public readonly position!: Vector;
    public readonly angle!: number;
}
