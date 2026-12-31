import { provideTranslateService } from '@ngx-translate/core';
import { render, RenderResult, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PagedList } from './paged-list';

async function renderPagedList(itemsCount: number): Promise<RenderResult<unknown>> {
    const template = `
        <app-paged-list [items]="items" [pageSize]="2" [shownItem]="shownItem">
            <ng-template #element let-item>
                <span>{{ item }}</span>
            </ng-template>
        </app-paged-list>
    `;

    return render(template, {
        imports: [PagedList],
        providers: [provideTranslateService({})],
        componentProperties: { items: Array.from({ length: itemsCount }, (_, i) => `Item ${i + 1}`), shownItem: null },
    });
}

function visibleItems(): (string | null)[] {
    return screen.queryAllByText(/^Item/).map((item) => item.textContent);
}

describe('PagedList', () => {
    it('shows the first page with a button to the next one only', async () => {
        await renderPagedList(5);

        expect(visibleItems()).toEqual(['Item 1', 'Item 2']);
        expect(screen.getAllByRole('button')).toEqual([screen.getByRole('button', { name: 'common.nextElements 3-4' })]);
    });

    it('goes to the next page', async () => {
        const user = userEvent.setup();
        await renderPagedList(5);

        await user.click(screen.getByRole('button', { name: 'common.nextElements 3-4' }));

        expect(visibleItems()).toEqual(['Item 3', 'Item 4']);
    });

    it('goes back to the previous page', async () => {
        const user = userEvent.setup();
        await renderPagedList(5);
        await user.click(screen.getByRole('button', { name: 'common.nextElements 3-4' }));

        await user.click(screen.getByRole('button', { name: 'common.previousElements 1-2' }));

        expect(visibleItems()).toEqual(['Item 1', 'Item 2']);
    });

    it('shows no button to the next page on the last one', async () => {
        const user = userEvent.setup();
        await renderPagedList(3);

        await user.click(screen.getByRole('button', { name: 'common.nextElements 3-3' }));

        expect(visibleItems()).toEqual(['Item 3']);
        expect(screen.queryByRole('button', { name: /common.nextElements/ })).toBeNull();
    });

    it('goes to the page of the shown item and stays there when it is cleared', async () => {
        const { rerender } = await renderPagedList(5);

        await rerender({ componentProperties: { shownItem: 'Item 4' }, partialUpdate: true });
        expect(visibleItems()).toEqual(['Item 3', 'Item 4']);

        await rerender({ componentProperties: { shownItem: null }, partialUpdate: true });
        expect(visibleItems()).toEqual(['Item 3', 'Item 4']);
    });

    it('can leave the page of the shown item', async () => {
        const user = userEvent.setup();
        const { rerender } = await renderPagedList(5);
        await rerender({ componentProperties: { shownItem: 'Item 4' }, partialUpdate: true });

        await user.click(screen.getByRole('button', { name: 'common.nextElements 5-5' }));

        expect(visibleItems()).toEqual(['Item 5']);
    });

    it('stays on the page chosen by the user when items are added', async () => {
        const user = userEvent.setup();
        const { rerender } = await renderPagedList(5);
        await rerender({ componentProperties: { shownItem: 'Item 4' }, partialUpdate: true });
        await user.click(screen.getByRole('button', { name: 'common.previousElements 1-2' }));

        await rerender({ componentProperties: { items: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6'] }, partialUpdate: true });

        expect(visibleItems()).toEqual(['Item 1', 'Item 2']);
    });

    it('shows no buttons when all items fit on one page', async () => {
        await renderPagedList(2);

        expect(visibleItems()).toEqual(['Item 1', 'Item 2']);
        expect(screen.queryAllByRole('button')).toEqual([]);
    });
});
