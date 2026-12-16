import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, contentChild, input, signal, TemplateRef } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IdsFlatButton } from 'irr-design-system/action';

/**
 * Renders a long list one page at a time, with buttons to the previous and next page, so that only one page is in the DOM.
 * Each item is rendered with the projected `<ng-template #element let-item>`.
 */
@Component({
    selector: 'app-paged-list',
    imports: [NgTemplateOutlet, IdsFlatButton, TranslatePipe],
    template: `
        @if (hasPreviousPage()) {
            @let previousPages = previousPageNumbers();
            <ids-flat-button
                class="button-size-9 [--ids-flat-button-fill:var(--color-surface-item)] [--ids-flat-button-radius:var(--ids-radius-sm)]"
                (clicked)="goToPreviousPage()"
            >
                {{ 'common.previousElements' | translate }} {{ previousPages.from }}-{{ previousPages.to }}
            </ids-flat-button>
        }

        @for (item of itemsToShow(); track $index) {
            <ng-container [ngTemplateOutlet]="template()" [ngTemplateOutletContext]="{ $implicit: item }" />
        }

        @if (hasNextPage()) {
            @let nextPages = nextPageNumbers();
            <ids-flat-button
                class="button-size-9 [--ids-flat-button-fill:var(--color-surface-item)] [--ids-flat-button-radius:var(--ids-radius-sm)]"
                (clicked)="goToNextPage()"
            >
                {{ 'common.nextElements' | translate }} {{ nextPages.from }}-{{ nextPages.to }}
            </ids-flat-button>
        }
    `,
    host: { class: 'flex flex-col gap-1.5' },
})
export class PagedList<T> {
    protected readonly template = contentChild.required<TemplateRef<unknown>>('element');

    /** Number of items on a page; the buttons show only when there are more items. */
    public readonly pageSize = input<number>(50);

    /** All items, not only those of the current page. */
    public readonly items = input.required<T[]>();

    private readonly page = signal<number>(1);

    protected readonly itemsToShow = computed<T[]>(() => {
        const pageSize = this.pageSize();
        const startIndex = (this.page() - 1) * pageSize;
        return this.items().slice(startIndex, startIndex + pageSize);
    });

    protected readonly hasPreviousPage = computed<boolean>(() => this.page() > 1);

    protected readonly previousPageNumbers = computed<{ from: number; to: number }>(() => {
        const from = (this.page() - 2) * this.pageSize() + 1;
        const to = (this.page() - 1) * this.pageSize();
        return { from: Math.max(from, 1), to: Math.min(to, this.items().length) };
    });

    protected readonly hasNextPage = computed<boolean>(() => this.page() * this.pageSize() < this.items().length);

    protected readonly nextPageNumbers = computed<{ from: number; to: number }>(() => {
        const from = this.page() * this.pageSize() + 1;
        const to = (this.page() + 1) * this.pageSize();
        return { from: Math.min(from, this.items().length), to: Math.min(to, this.items().length) };
    });

    protected goToPreviousPage(): void {
        if (this.hasPreviousPage()) {
            this.page.update((value) => value - 1);
        }
    }

    protected goToNextPage(): void {
        if (this.hasNextPage()) {
            this.page.update((value) => value + 1);
        }
    }
}
