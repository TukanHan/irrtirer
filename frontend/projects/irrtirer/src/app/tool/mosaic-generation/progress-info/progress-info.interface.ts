export interface GenerationProgress {
    type: 'progress';
    sectorName: string;
    sectorNumber: number;
    sectorCount: number;
    fraction: number;
}

export interface MeshGenerationProgress {
    type: 'init';
}

export type InfoState = GenerationProgress | MeshGenerationProgress;
