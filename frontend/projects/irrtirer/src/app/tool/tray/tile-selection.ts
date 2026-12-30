import { Service, signal } from '@angular/core';

@Service({ autoProvided: false })
export class TileSelection {
    private readonly tileId = signal<string | null>(null);

    public readonly selectedTileId = this.tileId.asReadonly();

    public select(tileId: string): void {
        this.tileId.set(tileId);
    }

    public toggle(tileId: string): void {
        this.tileId.update((selectedTileId) => (selectedTileId === tileId ? null : tileId));
    }

    public clear(): void {
        this.tileId.set(null);
    }
}
