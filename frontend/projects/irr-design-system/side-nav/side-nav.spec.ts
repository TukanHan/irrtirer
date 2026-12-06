import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { render, screen, waitFor } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { IdsSideNav } from './side-nav';
import { IdsSideNavItem } from './side-nav-item/side-nav-item';

describe('IdsSideNav', () => {
    it('renders a navigation landmark named by ariaLabel', async () => {
        await render('<ids-side-nav ariaLabel="Lorem"><ids-side-nav-item link="/ipsum" label="Ipsum" icon="folder" /></ids-side-nav>', {
            imports: [IdsSideNav, IdsSideNavItem],
            providers: [provideRouter([])],
        });

        const navigation = screen.getByRole('navigation', { name: 'Lorem' });

        expect(navigation.contains(screen.getByRole('link', { name: 'Ipsum' }))).toBe(true);
    });

    it('marks the item of the current route with aria-current', async () => {
        await render(
            `<ids-side-nav>
                <ids-side-nav-item link="/lorem" label="Lorem" icon="folder" />
                <ids-side-nav-item link="/ipsum" label="Ipsum" icon="folder" />
            </ids-side-nav>`,
            {
                imports: [IdsSideNav, IdsSideNavItem],
                providers: [provideRouter([{ path: '**', children: [] }])],
            },
        );

        await TestBed.inject(Router).navigateByUrl('/ipsum');

        await waitFor(() => expect(screen.getByRole('link', { name: 'Ipsum' }).getAttribute('aria-current')).toBe('page'));
        expect(screen.getByRole('link', { name: 'Lorem' }).hasAttribute('aria-current')).toBe(false);
    });

    it('keeps a disabled item a named link that leads nowhere', async () => {
        await render('<ids-side-nav-item link="/ipsum" label="Ipsum" icon="folder" disabled />', {
            imports: [IdsSideNavItem],
            providers: [provideRouter([])],
        });

        const link = screen.getByRole('link', { name: 'Ipsum' });

        expect(link.getAttribute('aria-disabled')).toBe('true');
        expect(link.getAttribute('href')).toBeNull();
    });
});
