import { Component, inject, output } from '@angular/core';
import { MosaicGenerationState } from '../mosaic-generation-state';
import { GeneratedTileModel } from '../mosaic-generation.interface';
import { SectorListElem } from './sector-list-elem/sector-list-elem';

@Component({
    selector: 'app-mosaic-hierarchy',
    imports: [SectorListElem],
    template: `
        @for (sector of generationState.sectors(); track $index) {
            <app-sector-list-elem [sector]="sector" (tilePreviewed)="tilePreviewed.emit($event)" />
        }
    `,
    host: { class: 'flex flex-col gap-1.5' },
})
export class MosaicHierarchy {
    public readonly tilePreviewed = output<GeneratedTileModel>();

    protected readonly generationState = inject(MosaicGenerationState);
}
