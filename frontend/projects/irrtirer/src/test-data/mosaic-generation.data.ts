import { SectionGenerationResult } from '../app/core/models/api/api.models';
import { Vector } from '../app/core/models/math/vector.model';
import { MosaicProjectModel } from '../app/core/models/mosaic-project.model';
import { faceSector } from './sector.data';
import { tileMock, tilesSetMock } from './tiles-set.data';

export const singleTileProject: MosaicProjectModel = {
    config: { base64Image: '', mosaicWidth: 100 },
    tilesSets: [{ ...tilesSetMock, tiles: [tileMock] }],
    sectors: [faceSector],
};

export const singleTileSection: SectionGenerationResult = {
    sectorId: faceSector.id,
    tilesTransforms: [{ tileId: tileMock.id, position: Vector.zero, angle: 0 }],
};
