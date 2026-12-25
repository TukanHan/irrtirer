import { Subject } from 'rxjs';
import { vi } from 'vitest';
import { SectionGenerationResult, SectorTriangulationMeshPartsModel } from '../app/core/models/api/api.models';

export class MosaicGenerationHubStub {
    public readonly sectionsMeshReceived$ = new Subject<SectorTriangulationMeshPartsModel[]>();
    public readonly sectionGenerated$ = new Subject<SectionGenerationResult>();
    public readonly generationFinished$ = new Subject<void>();
    public readonly generationAbortedWithError$ = new Subject<void>();
    public readonly restartConnection = vi.fn(() => Promise.resolve());
    public readonly stopConnection = vi.fn(() => Promise.resolve());
    public readonly initMosaicTriangulation = vi.fn(() => Promise.resolve());
    public readonly startLongRunningTask = vi.fn(() => Promise.resolve());
}
