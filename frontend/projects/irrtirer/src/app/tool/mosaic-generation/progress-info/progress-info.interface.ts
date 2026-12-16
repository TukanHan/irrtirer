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

export interface GenerationSummary {
    type: 'done';
    tileCount: number;
    sectorCount: number;
}

export type InfoState = GenerationProgress | MeshGenerationProgress | GenerationSummary;
