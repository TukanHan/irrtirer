import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IdsMenuRadioGroup } from '../menu-radio-group/menu-radio-group';
import { IdsMenuRadioItem } from './menu-radio-item';

const imports = [IdsMenuRadioGroup, IdsMenuRadioItem];

describe('IdsMenuRadioItem', () => {
    it('renders a radio menu item named by its content, out of the tab sequence', async () => {
        await render(
            '<ids-menu-radio-group ariaLabel="Lorem" [value]="1"><ids-menu-radio-item [value]="1">Ipsum</ids-menu-radio-item></ids-menu-radio-group>',
            { imports },
        );
        const item = screen.getByRole('menuitemradio', { name: 'Ipsum' });

        expect(item.getAttribute('tabindex')).toBe('-1');
    });

    it('emits clicked with the mouse event when clicked', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        await render(
            '<ids-menu-radio-group ariaLabel="Lorem" [value]="1"><ids-menu-radio-item [value]="2" (clicked)="onClick($event)">Ipsum</ids-menu-radio-item></ids-menu-radio-group>',
            { imports, componentProperties: { onClick } },
        );

        await user.click(screen.getByRole('menuitemradio'));

        expect(onClick).toHaveBeenCalledExactlyOnceWith(expect.any(MouseEvent));
    });

    it('is disabled and does not emit clicked when disabled', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        await render(
            '<ids-menu-radio-group ariaLabel="Lorem" [value]="1"><ids-menu-radio-item [value]="2" disabled (clicked)="onClick($event)">Ipsum</ids-menu-radio-item></ids-menu-radio-group>',
            { imports, componentProperties: { onClick } },
        );
        const item = screen.getByRole<HTMLButtonElement>('menuitemradio');

        await user.click(item);

        expect(item.disabled).toBe(true);
        expect(onClick).not.toHaveBeenCalled();
    });
});
