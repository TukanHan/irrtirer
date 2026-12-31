import { Service, signal } from '@angular/core';
import { ReplaySubject } from 'rxjs';

/** Tile selected in a view, shared by its canvas and its list. */
@Service({ autoProvided: false })
export class TileSelection {
    private readonly tileId = signal<string | null>(null);

    public readonly selectedTileId = this.tileId.asReadonly();

    private readonly tilePreviewed = new ReplaySubject<string>(1);

    /** Id of the tile the canvas should travel to. */
    public readonly tilePreviewed$ = this.tilePreviewed.asObservable();

    public toggle(tileId: string): void {
        this.tileId.update((selectedTileId) => (selectedTileId === tileId ? null : tileId));
    }

    /** Selects the tile and makes the canvas travel to it. */
    public preview(tileId: string): void {
        this.tileId.set(tileId);
        this.tilePreviewed.next(tileId);
    }

    /** Previews the tile, or clears the selection when the tile is already selected. */
    public togglePreview(tileId: string): void {
        if (this.selectedTileId() === tileId) {
            this.clear();
        } else {
            this.preview(tileId);
        }
    }

    public clear(): void {
        this.tileId.set(null);
    }
}
