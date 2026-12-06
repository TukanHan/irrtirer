import { ListKeyManager } from '@angular/cdk/a11y';
import { CdkConnectedOverlay, ConnectedOverlayPositionChange, ConnectedPosition } from '@angular/cdk/overlay';
import { Component, contentChildren, ElementRef, inject, input, OutputRefSubscription, Signal, signal } from '@angular/core';
import { getOverlaySide, IdentityCounter, OVERLAY_SPACING, OverlaySide } from 'irr-design-system/internal';
import { IdsMenuItem } from './menu-item/menu-item';

/**
 * List of actions in a floating panel, opened by a control with `[idsMenuTriggerFor]`.
 * Implements the [APG Menu Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/).
 */
@Component({
    selector: 'ids-menu',
    imports: [CdkConnectedOverlay],
    template: `
        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="origin()"
            [cdkConnectedOverlayOpen]="isOpen()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayViewportMargin]="viewportMargin"
            (overlayOutsideClick)="close()"
            (attach)="onOpened()"
            (detach)="onClosed()"
            (positionChange)="onPositionChange($event)"
        >
            <div
                role="menu"
                tabindex="-1"
                class="ids-floating-layer ids-menu-panel"
                animate.enter="ids-floating-layer-enter"
                animate.leave="ids-floating-layer-leave"
                [class]="panelClass()"
                [id]="panelId"
                [attr.aria-labelledby]="labelledBy()"
                [attr.data-side]="side()"
                (keydown)="onKeydown($event)"
            >
                <ng-content />
            </div>
        </ng-template>
    `,
    styleUrls: ['../styles/shared/ids-floating-layer.css', './menu.css'],
})
export class IdsMenu {
    /** Classes for the floating panel, which is rendered outside the `ids-menu` element. */
    public readonly panelClass = input<string>();

    /** @internal */
    public readonly panelId = `ids-menu-${inject(IdentityCounter).getNextIdNumber()}`;

    protected readonly viewportMargin = OVERLAY_SPACING;

    private readonly host = inject(ElementRef<HTMLElement>);

    private readonly items = contentChildren(IdsMenuItem, { descendants: true });

    private readonly openState = signal<boolean>(false);

    /** Whether the panel is shown. */
    public readonly isOpen: Signal<boolean> = this.openState.asReadonly();

    protected readonly origin = signal<HTMLElement>(this.host.nativeElement);

    protected readonly labelledBy = signal<string | null>(null);

    protected readonly side = signal<OverlaySide>('bottom');

    protected readonly positions: ConnectedPosition[] = [
        { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
        { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom' },
    ];

    private triggerControl: HTMLElement | undefined;
    private keyManager: ListKeyManager<HTMLButtonElement> | undefined;
    private itemClicks: OutputRefSubscription[] = [];

    /**
     * Opens the menu below `origin`, or closes it. `triggerControl` names the menu and gets focus back on close.
     * @internal
     */
    public toggle(origin: HTMLElement, triggerControl: HTMLElement): void {
        this.origin.set(origin);
        this.triggerControl = triggerControl;
        this.labelledBy.set(triggerControl.id);
        this.openState.update((isOpen) => !isOpen);
    }

    /** Closes the menu without moving focus. */
    public close(): void {
        this.openState.set(false);
    }

    protected onOpened(): void {
        // Native buttons, not items: a signal `disabled` breaks ListKeyManagerOption; native focus() breaks FocusableOption.
        const controls = this.items().map((item) => item.nativeControl().nativeElement);
        this.keyManager = new ListKeyManager(controls).withWrap().withHomeAndEnd();
        this.keyManager.setFirstItemActive();
        this.keyManager.activeItem?.focus();

        this.itemClicks = this.items().map((item) => item.clicked.subscribe(() => this.closeAndReturnFocus()));
    }

    protected onClosed(): void {
        this.keyManager?.destroy();
        this.keyManager = undefined;
        this.itemClicks.forEach((subscription) => subscription.unsubscribe());
        this.itemClicks = [];
    }

    protected onPositionChange(change: ConnectedOverlayPositionChange): void {
        this.side.set(getOverlaySide(change.connectionPair));
    }

    protected onKeydown(event: KeyboardEvent): void {
        if (event.key === 'Escape' || event.key === 'Tab') {
            this.closeAndReturnFocus();
            return;
        }

        this.keyManager?.onKeydown(event);
        this.keyManager?.activeItem?.focus();
    }

    private closeAndReturnFocus(): void {
        this.close();
        // The trigger reflects the closed state only after rendering; it must be closed already when focus lands on it.
        this.triggerControl?.setAttribute('aria-expanded', 'false');
        this.triggerControl?.focus();
    }
}
