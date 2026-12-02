import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IdsMenuItem } from './menu-item';

describe('IdsMenuItem', () => {
    it('renders a menu item named by its content', async () => {
        await render('<ids-menu-item>Lorem ipsum</ids-menu-item>', { imports: [IdsMenuItem] });

        expect(screen.queryByRole('menuitem', { name: 'Lorem ipsum' })).not.toBeNull();
    });

    it('stays out of the tab sequence', async () => {
        await render('<ids-menu-item>Lorem ipsum</ids-menu-item>', { imports: [IdsMenuItem] });

        expect(screen.getByRole('menuitem').getAttribute('tabindex')).toBe('-1');
    });

    it('emits clicked with the mouse event when clicked', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        await render('<ids-menu-item (clicked)="onClick($event)">Lorem ipsum</ids-menu-item>', {
            imports: [IdsMenuItem],
            componentProperties: { onClick },
        });

        await user.click(screen.getByRole('menuitem'));

        expect(onClick).toHaveBeenCalledExactlyOnceWith(expect.any(MouseEvent));
    });

    it('defaults to the neutral variant', async () => {
        await render('<ids-menu-item>Lorem ipsum</ids-menu-item>', { imports: [IdsMenuItem] });

        expect(screen.getByRole('menuitem').parentElement?.dataset['variant']).toBe('neutral');
    });

    it('applies the danger variant', async () => {
        await render('<ids-menu-item variant="danger">Lorem ipsum</ids-menu-item>', { imports: [IdsMenuItem] });

        expect(screen.getByRole('menuitem').parentElement?.dataset['variant']).toBe('danger');
    });

    it('shows the shortcut and announces it through aria-keyshortcuts, outside the name', async () => {
        await render('<ids-menu-item shortcut="Control+D">Lorem ipsum</ids-menu-item>', { imports: [IdsMenuItem] });
        const item = screen.getByRole('menuitem', { name: 'Lorem ipsum' });

        expect(item.textContent).toContain('Control+D');
        expect(item.getAttribute('aria-keyshortcuts')).toBe('Control+D');
    });

    it('is disabled and does not emit clicked when disabled', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        await render('<ids-menu-item disabled (clicked)="onClick($event)">Lorem ipsum</ids-menu-item>', {
            imports: [IdsMenuItem],
            componentProperties: { onClick },
        });
        const item = screen.getByRole<HTMLButtonElement>('menuitem');

        await user.click(item);

        expect(item.disabled).toBe(true);
        expect(onClick).not.toHaveBeenCalled();
    });
});
