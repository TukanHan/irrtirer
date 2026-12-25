import { afterNextRender, Directive, inject } from '@angular/core';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IDS_NATIVE_CONTROL_HOST } from 'irr-design-system/internal';
import { IdsFlatButton } from './flat-button';

@Directive({ selector: '[idsFocusNativeControl]' })
class FocusNativeControl {
    constructor() {
        const host = inject(IDS_NATIVE_CONTROL_HOST, { self: true });
        afterNextRender(() => host.nativeControl().nativeElement.focus());
    }
}

describe('IdsFlatButton', () => {
    it('exposes the native button to library directives', async () => {
        await render('<ids-flat-button idsFocusNativeControl>Lorem ipsum</ids-flat-button>', { imports: [IdsFlatButton, FocusNativeControl] });

        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Lorem ipsum' }));
    });

    it('uses the projected content as its accessible name', async () => {
        await render('<ids-flat-button>Lorem ipsum</ids-flat-button>', { imports: [IdsFlatButton] });

        expect(screen.queryByRole('button', { name: 'Lorem ipsum' })).not.toBeNull();
    });

    it('uses ariaLabel as its accessible name', async () => {
        await render('<ids-flat-button ariaLabel="Dolor"><span aria-hidden="true">sit</span></ids-flat-button>', { imports: [IdsFlatButton] });

        expect(screen.queryByRole('button', { name: 'Dolor' })).not.toBeNull();
    });

    it('emits clicked with the mouse event when clicked', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        await render('<ids-flat-button (clicked)="onClick($event)">Lorem ipsum</ids-flat-button>', {
            imports: [IdsFlatButton],
            componentProperties: { onClick },
        });

        await user.click(screen.getByRole('button'));

        expect(onClick).toHaveBeenCalledExactlyOnceWith(expect.any(MouseEvent));
    });

    it('is disabled and does not emit clicked when disabled', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        await render('<ids-flat-button disabled (clicked)="onClick($event)">Lorem ipsum</ids-flat-button>', {
            imports: [IdsFlatButton],
            componentProperties: { onClick },
        });
        const button = screen.getByRole<HTMLButtonElement>('button');

        await user.click(button);

        expect(button.disabled).toBe(true);
        expect(onClick).not.toHaveBeenCalled();
    });

    it('defaults to type button', async () => {
        await render('<ids-flat-button>Lorem ipsum</ids-flat-button>', { imports: [IdsFlatButton] });

        expect(screen.getByRole<HTMLButtonElement>('button').type).toBe('button');
    });

    it.each(['submit', 'reset'] as const)('applies type %s', async (type) => {
        await render('<ids-flat-button [type]="type">Lorem ipsum</ids-flat-button>', {
            imports: [IdsFlatButton],
            componentProperties: { type },
        });

        expect(screen.getByRole<HTMLButtonElement>('button').type).toBe(type);
    });

    it('sets neither aria-expanded nor aria-pressed by default', async () => {
        await render('<ids-flat-button>Lorem ipsum</ids-flat-button>', { imports: [IdsFlatButton] });
        const button = screen.getByRole('button');

        expect(button.hasAttribute('aria-expanded')).toBe(false);
        expect(button.hasAttribute('aria-pressed')).toBe(false);
    });

    it.each([true, false])('reflects expanded %s as aria-expanded', async (expanded) => {
        await render('<ids-flat-button [expanded]="expanded">Lorem ipsum</ids-flat-button>', {
            imports: [IdsFlatButton],
            componentProperties: { expanded },
        });

        expect(screen.getByRole('button').getAttribute('aria-expanded')).toBe(String(expanded));
    });

    it.each([true, false])('reflects pressed %s as aria-pressed', async (pressed) => {
        await render('<ids-flat-button [pressed]="pressed">Lorem ipsum</ids-flat-button>', {
            imports: [IdsFlatButton],
            componentProperties: { pressed },
        });

        expect(screen.getByRole('button').getAttribute('aria-pressed')).toBe(String(pressed));
    });

    // Variants are purely visual - the host's data-variant attribute is the only observable effect in the DOM.
    it('defaults to the neutral variant', async () => {
        await render('<ids-flat-button>Lorem ipsum</ids-flat-button>', { imports: [IdsFlatButton] });

        expect(screen.getByRole('button').parentElement?.dataset['variant']).toBe('neutral');
    });

    it('applies the danger variant', async () => {
        await render('<ids-flat-button variant="danger">Lorem ipsum</ids-flat-button>', { imports: [IdsFlatButton] });

        expect(screen.getByRole('button').parentElement?.dataset['variant']).toBe('danger');
    });
});
