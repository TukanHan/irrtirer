import { NgTemplateOutlet, SlicePipe } from '@angular/common';
import { booleanAttribute, Component, computed, contentChild, inject, input, linkedSignal, TemplateRef } from '@angular/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { TileModel } from '../../core/models/mosaic-project.model';
import { ExpandablePanel } from '../expandable-panel/expandable-panel';
import { ListItem } from '../list-item/list-item';
import { PagedList } from '../paged-list/paged-list';
import { ScrollIntoViewWhen } from '../scroll-into-view-when/scroll-into-view-when';
import { TileSelection } from '../tile-selection/tile-selection';
import { TileThumbnail } from '../tile-thumbnail/tile-thumbnail';

/**
 * Header with an expandable list of tiles, connected to the `TileSelection` of the view: it expands and scrolls to the selected tile, and a click on a tile previews it.
 * The projected content is the header; content marked with `actions` goes to its right side and content marked with `empty` replaces an empty list.
 * An optional `<ng-template #tileActions let-tile>` adds actions to every tile.
 */
@Component({
    selector: 'app-tiles-group',
    imports: [ExpandablePanel, IdsFlatButton, IdsIcon, ListItem, NgTemplateOutlet, PagedList, ScrollIntoViewWhen, SlicePipe, TileThumbnail],
    template: `
        <app-list-item [class]="indent()">
            <ng-content />
            <ng-content select="[actions]" ngProjectAs="[actions]" />
            <ids-flat-button
                actions
                class="button-size-8 button-content-fg-muted"
                [ariaLabel]="name()"
                [expanded]="isOpen()"
                (clicked)="toggleTilesList()"
            >
                <ids-icon class="chevron icon-weight-400" name="keyboard_arrow_up" [class.closed]="!isOpen()" />
            </ids-flat-button>
        </app-list-item>
        <app-expandable-panel [isOpen]="isOpen()">
            @if (tiles().length) {
                <app-paged-list class="mt-1.5" [items]="tiles()" [shownItem]="selectedTile()">
                    <ng-template #element let-tile>
                        @let isSelected = tile === selectedTile();
                        <app-list-item
                            class="cursor-pointer gap-3 py-2!"
                            [class]="indent()"
                            [selected]="isSelected"
                            [appScrollIntoViewWhen]="isSelected"
                            (mousedown)="selection.togglePreview(tile.id)"
                        >
                            <span class="flex items-center gap-3">
                                <app-tile-thumbnail [tile]="tile" />
                                {{ tile.id | slice: 0 : 8 }}
                            </span>
                            <ng-container
                                ngProjectAs="[actions]"
                                [ngTemplateOutlet]="tileActions() ?? null"
                                [ngTemplateOutletContext]="{ $implicit: tile }"
                            />
                        </app-list-item>
                    </ng-template>
                </app-paged-list>
            } @else {
                <ng-content select="[empty]" />
            }
        </app-expandable-panel>
    `,
})
export class TilesGroup {
    /** Accessible name of the button that expands the list. */
    public readonly name = input.required<string>();

    public readonly tiles = input.required<TileModel[]>();

    /** Moves the content of the header and of the tiles to the right, in line with a list that has drag handles. */
    public readonly indented = input(false, { transform: booleanAttribute });

    protected readonly indent = computed(() => (this.indented() ? 'pl-6!' : ''));

    protected readonly tileActions = contentChild<TemplateRef<unknown>>('tileActions');

    protected readonly selection = inject(TileSelection);

    protected readonly selectedTile = computed(() => {
        const selectedTileId = this.selection.selectedTileId();

        return this.tiles().find(({ id }) => id === selectedTileId) ?? null;
    });

    protected readonly isOpen = linkedSignal<TileModel | null, boolean>({
        source: this.selectedTile,
        computation: (tile, previous) => tile !== null || (previous?.value ?? false),
    });

    protected toggleTilesList(): void {
        this.isOpen.update((value) => !value);
    }
}
