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
    tileCount: number;
    sectorCount: number;
}

export interface GenerationEnd extends GenerationSummary {
    type: 'done' | 'stopped';
}

export type InfoState = GenerationProgress | MeshGenerationProgress | GenerationEnd;

export type InfoStateType = InfoState['type'];
