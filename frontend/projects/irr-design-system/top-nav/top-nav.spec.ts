import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { render, screen, waitFor } from '@testing-library/angular';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { IdsFlatLink } from 'irr-design-system/action';
import { IdsTopNav } from './top-nav';

async function renderTopNav(): Promise<HTMLElement> {
    const { container } = await render(
        `
            <ids-top-nav ariaLabel="Lorem ipsum">
                <ids-flat-link link="/lorem">Lorem</ids-flat-link>
                <ids-flat-link link="/ipsum">Ipsum</ids-flat-link>
            </ids-top-nav>
        `,
        {
            imports: [IdsTopNav, IdsFlatLink],
            providers: [provideRouter([{ path: '**', children: [] }])],
        },
    );

    return container.querySelector<HTMLElement>('.ids-top-nav-indicator')!;
}

function mockLinkBoxes(): void {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
        const left = this.textContent.trim() === 'Ipsum' ? 100 : 0;
        return { left, width: this.tagName === 'NAV' ? 200 : 80 } as DOMRect;
    });
}

describe('IdsTopNav', () => {
    beforeEach(() => {
        vi.stubGlobal(
            'ResizeObserver',
            class {
                public observe = vi.fn();
                public disconnect = vi.fn();
            },
        );
    });

    it('watches the size of the nav and each link', async () => {
        const observe = vi.fn<(element: Element) => void>();
        vi.stubGlobal(
            'ResizeObserver',
            class {
                public observe = observe;
                public disconnect = vi.fn();
            },
        );

        await renderTopNav();

        const observed = observe.mock.calls.map(([element]) => element.tagName);
        expect(observed).toEqual(['NAV', 'IDS-FLAT-LINK', 'IDS-FLAT-LINK']);
    });

    it('renders a labelled navigation landmark with its links', async () => {
        await renderTopNav();

        const nav = screen.getByRole('navigation', { name: 'Lorem ipsum' });

        expect(nav.querySelectorAll('a')).toHaveLength(2);
    });

    it('moves the indicator under the current link', async () => {
        mockLinkBoxes();
        const indicator = await renderTopNav();

        await TestBed.inject(Router).navigateByUrl('/ipsum');

        await waitFor(() => expect(indicator.style.getPropertyValue('--ids-top-nav-indicator-x')).toBe('100px'));
        expect(indicator.style.getPropertyValue('--ids-top-nav-indicator-width')).toBe('80px');
    });
});
