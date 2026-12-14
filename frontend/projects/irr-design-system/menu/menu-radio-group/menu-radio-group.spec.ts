import { signal } from '@angular/core';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { IdsMenuRadioItem } from '../menu-radio-item/menu-radio-item';
import { IdsMenuRadioGroup } from './menu-radio-group';

const imports = [IdsMenuRadioGroup, IdsMenuRadioItem];

const template = `
    <ids-menu-radio-group ariaLabel="Lorem" [(value)]="value">
        <ids-menu-radio-item value="ipsum">Ipsum</ids-menu-radio-item>
        <ids-menu-radio-item value="dolor">Dolor</ids-menu-radio-item>
    </ids-menu-radio-group>
`;

describe('IdsMenuRadioGroup', () => {
    it('renders a group named by ariaLabel', async () => {
        await render(template, { imports, componentProperties: { value: signal('ipsum') } });

        expect(screen.queryByRole('group', { name: 'Lorem' })).not.toBeNull();
    });

    it('checks only the item whose value is the group value', async () => {
        await render(template, { imports, componentProperties: { value: signal('ipsum') } });

        expect(screen.getByRole('menuitemradio', { name: 'Ipsum' }).getAttribute('aria-checked')).toBe('true');
        expect(screen.getByRole('menuitemradio', { name: 'Dolor' }).getAttribute('aria-checked')).toBe('false');
    });

    it('takes the value of the clicked item and moves the check to it', async () => {
        const user = userEvent.setup();
        const value = signal('ipsum');
        await render(template, { imports, componentProperties: { value } });

        await user.click(screen.getByRole('menuitemradio', { name: 'Dolor' }));

        expect(value()).toBe('dolor');
        expect(screen.getByRole('menuitemradio', { name: 'Ipsum' }).getAttribute('aria-checked')).toBe('false');
        expect(screen.getByRole('menuitemradio', { name: 'Dolor' }).getAttribute('aria-checked')).toBe('true');
    });
});
