import { provideRouter } from '@angular/router';
import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { IdsFlatLink } from 'irr-design-system/action';
import { IdsTopNav } from './top-nav';

describe('IdsTopNav', () => {
    it('renders a labelled navigation landmark with its links', async () => {
        await render(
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

        const nav = screen.getByRole('navigation', { name: 'Lorem ipsum' });

        expect(nav.querySelectorAll('a')).toHaveLength(2);
    });
});
