import { FlexibleConnectedPositionStrategy, Overlay, OverlayPositionBuilder } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Component, ElementRef, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IDS_OVERLAY_ANCHOR_HOST } from 'irr-design-system/internal';
import { IdsTooltip } from './tooltip';

@Component({ template: '' })
class Underlying {}

@Component({
    selector: 'ids-test-anchored',
    template: '<span #anchor>Dolor</span><span>Sit amet</span>',
    providers: [{ provide: IDS_OVERLAY_ANCHOR_HOST, useExisting: Anchored }],
})
class Anchored {
    public readonly overlayAnchor = viewChild.required<ElementRef<HTMLElement>>('anchor');
}

describe('IdsTooltip', () => {
    it('shows the text and describes the host when the host is focused', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" />', { imports: [IdsTooltip] });

        await user.tab();

        expect((await screen.findByRole('tooltip')).textContent.trim()).toBe('Lorem ipsum');
        expect(screen.getByRole('textbox', { name: 'Name', description: 'Lorem ipsum' })).not.toBeNull();
    });

    it('describes the focused descendant of the host', async () => {
        const user = userEvent.setup();
        await render('<div idsTooltip="Lorem ipsum"><button>Dolor</button></div>', { imports: [IdsTooltip] });

        await user.tab();
        await screen.findByRole('tooltip');

        expect(screen.getByRole('button', { name: 'Dolor', description: 'Lorem ipsum' })).not.toBeNull();
    });

    it('keeps existing descriptions and restores them on blur', async () => {
        const user = userEvent.setup();
        await render('<p id="hint">Sit amet</p><input aria-label="Name" aria-describedby="hint" idsTooltip="Lorem ipsum" />', {
            imports: [IdsTooltip],
        });
        const input = screen.getByRole('textbox');

        await user.tab();
        await screen.findByRole('tooltip');
        const describedWhileFocused = screen.getByRole('textbox', { description: 'Sit amet Lorem ipsum' });
        await user.tab();

        expect(describedWhileFocused).toBe(input);
        expect(screen.queryByRole('tooltip')).toBeNull();
        expect(input.getAttribute('aria-describedby')).toBe('hint');
    });

    it('removes the description when focus leaves', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" />', { imports: [IdsTooltip] });
        const input = screen.getByRole('textbox');

        await user.tab();
        await screen.findByRole('tooltip');
        await user.tab();

        expect(screen.queryByRole('tooltip')).toBeNull();
        expect(input.hasAttribute('aria-describedby')).toBe(false);
    });

    it('shows the text on hover without describing the host', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" />', { imports: [IdsTooltip] });

        await user.hover(screen.getByRole('textbox'));

        expect(await screen.findByRole('tooltip')).not.toBeNull();
        expect(screen.getByRole('textbox').hasAttribute('aria-describedby')).toBe(false);
    });

    it('does not describe an element already named by the same text', async () => {
        const user = userEvent.setup();
        await render('<button aria-label="Lorem ipsum" idsTooltip="Lorem ipsum">x</button>', { imports: [IdsTooltip] });

        await user.tab();
        await screen.findByRole('tooltip');

        expect(screen.getByRole('button').hasAttribute('aria-describedby')).toBe(false);
    });

    it('closes as soon as the pointer leaves the host', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" />', { imports: [IdsTooltip] });
        await user.hover(screen.getByRole('textbox'));
        await screen.findByRole('tooltip');

        await user.unhover(screen.getByRole('textbox'));

        expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('stays open while the pointer moves between the host and the panel', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" />', { imports: [IdsTooltip] });
        await user.hover(screen.getByRole('textbox'));
        const input = screen.getByRole('textbox');
        const tooltip = await screen.findByRole('tooltip');

        // fireEvent: user-event does not set relatedTarget on mouseleave
        fireEvent.mouseLeave(input, { relatedTarget: tooltip });
        fireEvent.mouseOut(tooltip, { relatedTarget: input });

        expect(screen.queryByRole('tooltip')).toBe(tooltip);
    });

    it('closes as soon as the pointer leaves the panel', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" />', { imports: [IdsTooltip] });
        await user.hover(screen.getByRole('textbox'));
        const tooltip = await screen.findByRole('tooltip');
        await user.hover(tooltip);

        await user.unhover(tooltip);

        expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('closes on Escape while focus stays on the host', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" />', { imports: [IdsTooltip] });
        const input = screen.getByRole('textbox');

        await user.tab();
        await screen.findByRole('tooltip');
        await user.keyboard('{Escape}');

        expect(screen.queryByRole('tooltip')).toBeNull();
        expect(input.hasAttribute('aria-describedby')).toBe(false);
        expect(document.activeElement).toBe(input);
    });

    it('keeps Escape from the overlay underneath while open', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" />', { imports: [IdsTooltip] });
        // Stands for a dialog the host sits in: CDK dialogs listen for keys the same way.
        const underlying = TestBed.inject(Overlay).create();
        underlying.attach(new ComponentPortal(Underlying));
        const underlyingKeys: string[] = [];
        underlying.keydownEvents().subscribe((event) => underlyingKeys.push(event.key));
        await user.tab();
        await screen.findByRole('tooltip');
        underlyingKeys.length = 0;

        await user.keyboard('{Escape}');
        const keysWhileOpen = [...underlyingKeys];
        await user.keyboard('{Escape}');

        expect(keysWhileOpen).toEqual([]);
        expect(underlyingKeys).toEqual(['Escape']);
    });

    it.each([
        { scroll: 'moves the host', hostTop: 40, closes: true },
        // Focusing an element out of view: the browser scrolls it in before the panel opens, the scroll event comes after.
        { scroll: 'has already been applied', hostTop: 0, closes: false },
    ])('closes on a scroll that $scroll: $closes', async ({ hostTop, closes }) => {
        const user = userEvent.setup();
        await render('<section aria-label="Dolor"><input aria-label="Name" idsTooltip="Lorem ipsum" /></section>', { imports: [IdsTooltip] });
        const input = screen.getByRole('textbox');
        await user.hover(input);
        const tooltip = await screen.findByRole('tooltip');

        // jsdom has no layout: the scroll is simulated by where the host is afterwards.
        vi.spyOn(input, 'getBoundingClientRect').mockReturnValue(DOMRect.fromRect({ y: hostTop }));
        // fireEvent: user-event cannot scroll
        fireEvent.scroll(screen.getByRole('region', { name: 'Dolor' }));

        expect(screen.queryByRole('tooltip')).toBe(closes ? null : tooltip);
    });

    it('closes on Escape while hovered', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" />', { imports: [IdsTooltip] });

        await user.hover(screen.getByRole('textbox'));
        await screen.findByRole('tooltip');
        await user.keyboard('{Escape}');

        expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('adds the given classes to the panel', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" idsTooltipPanelClass="dolor amet" />', {
            imports: [IdsTooltip],
        });

        await user.tab();
        const tooltip = await screen.findByRole('tooltip');

        // Purely visual input: the classes are its only observable effect.
        expect([...tooltip.classList]).toEqual(expect.arrayContaining(['dolor', 'amet', 'ids-tooltip-panel']));
    });

    it('marks the panel with the side of the host it opens on', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" idsTooltipPosition="top" />', { imports: [IdsTooltip] });

        await user.tab();
        const tooltip = await screen.findByRole('tooltip');

        // Purely visual: the side only steers the direction the panel unrolls in.
        expect(tooltip.dataset['side']).toBe('top');
    });

    it('attaches to the anchor the host provides instead of the whole host', async () => {
        const user = userEvent.setup();
        await render('<ids-test-anchored idsTooltip="Lorem ipsum" />', { imports: [Anchored, IdsTooltip] });
        // jsdom has no layout, so the panel position cannot be measured: the origin handed to CDK is the observable effect.
        const connectTo = vi.spyOn(TestBed.inject(OverlayPositionBuilder), 'flexibleConnectedTo');

        await user.hover(screen.getByText('Sit amet'));
        await screen.findByRole('tooltip');

        expect(connectTo).toHaveBeenCalledExactlyOnceWith(new ElementRef(screen.getByText('Dolor')));
    });

    it('keeps a panel below the host aligned to its edges or flipped above, never beside it', async () => {
        const user = userEvent.setup();
        await render('<input aria-label="Name" idsTooltip="Lorem ipsum" idsTooltipPosition="bottom" />', { imports: [IdsTooltip] });
        const withPositions = vi.spyOn(FlexibleConnectedPositionStrategy.prototype, 'withPositions');

        await user.tab();
        await screen.findByRole('tooltip');

        const tried = withPositions.mock.calls[0][0].map((position) => `${position.originY} ${position.overlayX}`);
        expect(tried).toEqual(['bottom center', 'bottom end', 'bottom start', 'top center', 'top end', 'top start']);
    });

    it('updates the text and classes while open', async () => {
        const user = userEvent.setup();
        const { fixture, rerender } = await render('<input aria-label="Name" [idsTooltip]="text" [idsTooltipPanelClass]="panelClass" />', {
            imports: [IdsTooltip],
            componentProperties: { text: 'Lorem ipsum', panelClass: 'dolor' },
        });
        await user.tab();
        const tooltip = await screen.findByRole('tooltip');

        await rerender({ componentProperties: { text: 'Sit amet', panelClass: 'consectetur' } });
        await fixture.whenStable();

        expect(tooltip.textContent.trim()).toBe('Sit amet');
        // Purely visual input: the classes are its only observable effect.
        expect([...tooltip.classList]).toContain('consectetur');
        expect([...tooltip.classList]).not.toContain('dolor');
    });

    it('closes and removes the description when the text becomes blank', async () => {
        const user = userEvent.setup();
        const { fixture, rerender } = await render('<input aria-label="Name" [idsTooltip]="text" />', {
            imports: [IdsTooltip],
            componentProperties: { text: 'Lorem ipsum' },
        });
        await user.tab();
        await screen.findByRole('tooltip');

        await rerender({ componentProperties: { text: ' ' } });
        await fixture.whenStable();

        expect(screen.queryByRole('tooltip')).toBeNull();
        expect(screen.getByRole('textbox').hasAttribute('aria-describedby')).toBe(false);
    });

    it('describes the host once the text starts to differ from its name', async () => {
        const user = userEvent.setup();
        const { fixture, rerender } = await render('<button aria-label="Lorem ipsum" [idsTooltip]="text">x</button>', {
            imports: [IdsTooltip],
            componentProperties: { text: 'Lorem ipsum' },
        });
        await user.tab();
        await screen.findByRole('tooltip');

        await rerender({ componentProperties: { text: 'Sit amet' } });
        await fixture.whenStable();

        expect(screen.getByRole('button', { description: 'Sit amet' })).not.toBeNull();
    });

    it('shows nothing when the text is blank', async () => {
        const user = userEvent.setup();
        const { fixture } = await render('<input aria-label="Name" idsTooltip=" " />', { imports: [IdsTooltip] });

        await user.tab();
        await fixture.whenStable();

        expect(screen.queryByRole('tooltip')).toBeNull();
        expect(screen.getByRole('textbox').hasAttribute('aria-describedby')).toBe(false);
    });
});
