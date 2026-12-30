import { hasModifierKey } from '@angular/cdk/keycodes';
import { ConnectedPosition, FlexibleConnectedPositionStrategy, Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { DOCUMENT } from '@angular/common';
import { afterRenderEffect, ComponentRef, DestroyRef, Directive, ElementRef, inject, input, untracked, ViewContainerRef } from '@angular/core';
import { getOverlaySide, IdentityCounter, IDS_OVERLAY_ANCHOR_HOST, OVERLAY_SPACING } from 'irr-design-system/internal';
import { IdsTooltipContainer } from './tooltip-container/tooltip-container';

export type IdsTooltipPosition = 'auto' | 'top' | 'right' | 'bottom' | 'left';

type Side = Exclude<IdsTooltipPosition, 'auto'>;

/** In the order they are tried when the preferred side does not fit. */
const sides: Side[] = ['bottom', 'top', 'right', 'left'];

const connectedPositions: Record<Side, ConnectedPosition[]> = {
    top: [
        { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom' },
        { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom' },
        { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom' },
    ],
    right: [{ originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center' }],
    bottom: [
        { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top' },
        { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top' },
        { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
    ],
    left: [{ originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center' }],
};

/**
 * Shows a text hint in a floating panel while the host is hovered or focused. Closes when a scroll moves the host.
 * Implements the [APG Tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/).
 */
@Directive({
    selector: '[idsTooltip]',
    host: {
        '(mouseenter)': 'onMouseEnter()',
        '(mouseleave)': 'onMouseLeave($event)',
        '(focusin)': 'onFocusIn($event)',
        '(focusout)': 'onFocusOut()',
    },
})
export class IdsTooltip {
    /** Text of the hint. The tooltip does not open while it is blank. */
    public readonly idsTooltip = input.required<string>();

    /** Preferred side of the host (of the frame for a form field). `auto` means below, or the inner side for a host at the left or right viewport edge but not at the top. Above or below, the panel aligns to an edge of the host or flips to the opposite side when it does not fit, but never moves beside the host; beside it, the panel may move to any side. */
    public readonly idsTooltipPosition = input<IdsTooltipPosition>('auto');

    /** Classes for the floating panel, which is rendered outside the host element. */
    public readonly idsTooltipPanelClass = input<string>();

    private readonly host = inject(ElementRef<HTMLElement>);
    private readonly anchorHost = inject(IDS_OVERLAY_ANCHOR_HOST, { self: true, optional: true });
    private readonly overlay = inject(Overlay);
    private readonly document = inject(DOCUMENT);
    private readonly viewContainerRef = inject(ViewContainerRef);
    private readonly destroyRef = inject(DestroyRef);
    private readonly panelId = `ids-tooltip-${inject(IdentityCounter).getNextIdNumber()}`;

    private overlayRef: OverlayRef | undefined;
    private leavingOverlayRef: OverlayRef | undefined;
    private positionStrategy: FlexibleConnectedPositionStrategy | undefined;
    private container: ComponentRef<IdsTooltipContainer> | undefined;
    private focusedElement: Element | undefined;
    private describedElement: Element | undefined;
    private anchorPositionAtOpen = { top: 0, left: 0 };
    private readonly closeWhenAnchorScrolls = (): void => {
        const { top, left } = this.getAnchor().nativeElement.getBoundingClientRect();
        if (top !== this.anchorPositionAtOpen.top || left !== this.anchorPositionAtOpen.left) {
            this.closePanel();
        }
    };

    constructor() {
        this.destroyRef.onDestroy(() => {
            this.closePanel();
            this.leavingOverlayRef?.dispose();
        });
        this.refreshPanelOnInputChanges();
    }

    protected onMouseEnter(): void {
        this.openPanel();
    }

    protected onMouseLeave(event: MouseEvent): void {
        this.closeUnlessPointerStays(event.relatedTarget);
    }

    protected onFocusIn(event: FocusEvent): void {
        this.openPanel();
        this.focusedElement = event.target as Element;
        this.describe(this.focusedElement);
    }

    protected onFocusOut(): void {
        this.focusedElement = undefined;
        this.closePanel();
    }

    private refreshPanelOnInputChanges(): void {
        afterRenderEffect(() => {
            this.idsTooltip();
            this.idsTooltipPosition();
            this.idsTooltipPanelClass();
            untracked(() => this.refreshPanel());
        });
    }

    private openPanel(): void {
        if (this.overlayRef || !this.idsTooltip().trim()) {
            return;
        }

        // A panel still leaving would sit next to the new one, so it goes at once.
        this.leavingOverlayRef?.dispose();
        this.leavingOverlayRef = undefined;

        this.positionStrategy = this.overlay
            .position()
            .flexibleConnectedTo(this.getAnchor())
            .withPositions(this.getPositions())
            .withPush(true)
            .withViewportMargin(OVERLAY_SPACING);
        this.positionStrategy.positionChanges.subscribe((change) => {
            this.container?.setInput('side', getOverlaySide(change.connectionPair));
            this.container?.changeDetectorRef.detectChanges();
        });

        this.overlayRef = this.overlay.create({ positionStrategy: this.positionStrategy, hasBackdrop: false });

        const portal = new ComponentPortal(IdsTooltipContainer, this.viewContainerRef);
        this.container = this.overlayRef.attach(portal);
        this.renderPanel();

        this.overlayRef.overlayElement.addEventListener('mouseout', (event) => this.closeUnlessPointerStays(event.relatedTarget));
        this.overlayRef.keydownEvents().subscribe((event) => this.closeOnEscape(event));
        // CDK scroll strategies see only the window and containers marked `cdkScrollable`; this catches any scroll container without asking the app to mark it.
        // Compares positions instead of closing on every scroll: focusing an element out of view scrolls it in before the panel opens, but its scroll event comes after.
        const { top, left } = this.getAnchor().nativeElement.getBoundingClientRect();
        this.anchorPositionAtOpen = { top, left };
        this.document.addEventListener('scroll', this.closeWhenAnchorScrolls, { capture: true, passive: true });
    }

    private renderPanel(): void {
        this.container?.setInput('panelId', this.panelId);
        this.container?.setInput('text', this.idsTooltip());
        this.container?.setInput('panelClass', this.idsTooltipPanelClass());
        this.container?.changeDetectorRef.detectChanges();
    }

    private refreshPanel(): void {
        if (!this.overlayRef) {
            return;
        }

        if (!this.idsTooltip().trim()) {
            this.closePanel();
            return;
        }

        this.renderPanel();
        this.positionStrategy?.withPositions(this.getPositions());
        this.overlayRef.updatePosition();

        if (this.focusedElement) {
            this.removeDescription();
            this.describe(this.focusedElement);
        }
    }

    private closeOnEscape(event: KeyboardEvent): void {
        if (event.key === 'Escape' && !hasModifierKey(event)) {
            event.preventDefault();
            this.closePanel();
        }
    }

    private closeUnlessPointerStays(pointerTarget: EventTarget | null): void {
        const staysOnHost = pointerTarget instanceof Node && this.host.nativeElement.contains(pointerTarget);
        const staysOnPanel = pointerTarget instanceof Node && !!this.overlayRef?.overlayElement.contains(pointerTarget);
        if (!staysOnHost && !staysOnPanel) {
            this.closePanel();
        }
    }

    private closePanel(): void {
        this.removeDescription();
        this.document.removeEventListener('scroll', this.closeWhenAnchorScrolls, { capture: true });
        // Detach, not dispose: the panel plays its leave animation before CDK removes the overlay.
        this.overlayRef?.detach();
        this.leavingOverlayRef = this.overlayRef ?? this.leavingOverlayRef;
        this.overlayRef = undefined;
        this.positionStrategy = undefined;
        this.container = undefined;
    }

    private describe(element: Element): void {
        const alreadyNamedByText = element.getAttribute('aria-label') === this.idsTooltip();
        if (!this.overlayRef || alreadyNamedByText) {
            return;
        }

        element.setAttribute('aria-describedby', [...this.getForeignDescribedByIds(element), this.panelId].join(' '));
        this.describedElement = element;
    }

    private removeDescription(): void {
        if (!this.describedElement) {
            return;
        }

        const ids = this.getForeignDescribedByIds(this.describedElement);
        if (ids.length) {
            this.describedElement.setAttribute('aria-describedby', ids.join(' '));
        } else {
            this.describedElement.removeAttribute('aria-describedby');
        }
        this.describedElement = undefined;
    }

    private getForeignDescribedByIds(element: Element): string[] {
        const ids = element.getAttribute('aria-describedby')?.split(' ') ?? [];
        return ids.filter((id) => id && id !== this.panelId);
    }

    private getPositions(): ConnectedPosition[] {
        const position = this.idsTooltipPosition();
        if (position !== 'auto') {
            return this.getPositionsFor(position);
        }

        const anchorRect = this.getAnchor().nativeElement.getBoundingClientRect();
        const edgeSpace = 32;

        if (anchorRect.top <= edgeSpace) {
            return this.getPositionsFor('bottom');
        }

        if (anchorRect.left <= edgeSpace) {
            return this.getPositionsFor('right');
        }

        if (anchorRect.right >= window.innerWidth - edgeSpace) {
            return this.getPositionsFor('left');
        }

        return this.getPositionsFor('bottom');
    }

    private getAnchor(): ElementRef<HTMLElement> {
        return this.anchorHost?.overlayAnchor() ?? this.host;
    }

    private getPositionsFor(preferred: Side): ConnectedPosition[] {
        const staysAboveOrBelow = preferred === 'top' || preferred === 'bottom';
        const fallbacks = sides.filter((side) => side !== preferred && (!staysAboveOrBelow || side === 'top' || side === 'bottom'));
        return [preferred, ...fallbacks].flatMap((side) => connectedPositions[side]);
    }
}
