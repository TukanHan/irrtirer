import { Service } from '@angular/core';
import { ReplaySubject } from 'rxjs';
import { TileModel } from '../../core/models/mosaic-project.model';

@Service({ autoProvided: false })
export class TrayEventBus {
    private readonly tilePreviewed = new ReplaySubject<TileModel>(1);

    public readonly tilePreviewed$ = this.tilePreviewed.asObservable();

    public emitTilePreviewed(tile: TileModel): void {
        this.tilePreviewed.next(tile);
    }
}
