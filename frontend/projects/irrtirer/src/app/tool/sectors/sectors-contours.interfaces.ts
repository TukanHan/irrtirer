import { Vector } from 'active-canvas';
import { Triangle } from '../../core/models/math/triangle.model';
import { SectorSchema } from '../../core/models/mosaic-project.model';

export interface EditedSectorContour {
    sector: SectorSchema;
    selectedVertex: Vector | null;
}

export interface MovedVertex {
    previous: Vector;
    current: Vector;
}

export interface EditedSectorWithTriangulationMesh {
    sector: SectorSchema;
    mesh: Triangle[] | null;
    contour: Vector[] | null;
}

export interface SectorListChangeEvent {
    selectedSector: SectorSchema | null;
}
