import { CdkTrapFocus } from '@angular/cdk/a11y';
import { CdkConnectedOverlay, ConnectedOverlayPositionChange, ConnectedPosition } from '@angular/cdk/overlay';
import { booleanAttribute, Component, computed, ElementRef, inject, input, linkedSignal, model, output, signal, viewChild } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { IdsFormField } from 'irr-design-system/form';
import {
    formFieldErrorsId,
    getOverlaySide,
    IdentityCounter,
    IdentityGenerator,
    IDS_OVERLAY_ANCHOR_HOST,
    injectControlId,
    injectIdsI18n,
    OVERLAY_SPACING,
    OverlayAnchorHost,
    OverlaySide,
} from 'irr-design-system/internal';
import { normalizeHex } from './color-conversion/color-conversion';
import { IDS_COLOR_INPUT_I18N } from './color-input-i18n/color-input-i18n';
import { IdsColorPanel } from './color-panel/color-panel';

const COLOR_WHEN_EMPTY = '#FFFFFF';
const PANEL_MIN_WIDTH = '20rem';

/**
 * Read-only field showing a hex color code with a label and error messages; clicking it, or pressing Enter, Space or ArrowDown, opens a panel for picking the color.
 * Bind it to Signal Forms with `[formField]`.
 * Renders a native `<input>` that opens a non-modal dialog.
 */
@Component({
    selector: 'ids-color-input',
    imports: [IdsFormField, IdsColorPanel, CdkConnectedOverlay, CdkTrapFocus],
    hostDirectives: [{ directive: IdentityGenerator, inputs: ['id'] }],
    providers: [{ provide: IDS_OVERLAY_ANCHOR_HOST, useExisting: IdsColorInput }],
    template: `
        <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
            <input
                #field
                [value]="value()"
                (click)="togglePanel()"
                (keydown)="onFieldKeydown($event)"
                (blur)="touch.emit()"
                [disabled]="disabled()"
                [attr.aria-readonly]="readonly() ? 'true' : null"
                [required]="required()"
                [placeholder]="placeholder()"
                [attr.aria-invalid]="showError() ? 'true' : null"
                [attr.aria-describedby]="showError() ? errorsId() : null"
                [attr.aria-expanded]="isOpen()"
                [attr.aria-controls]="isOpen() ? panelId : null"
                type="text"
                role="combobox"
                aria-haspopup="dialog"
                readonly
                autocomplete="off"
                spellcheck="false"
                class="ids-field-control ids-type-value ids-color-input-field"
                [id]="identifier()"
            />
            <span
                idsSuffix
                aria-hidden="true"
                class="ids-color-input-swatch ids-color-preview"
                [style.color]="hexColor()"
                (click)="togglePanel()"
            ></span>
            <ng-content select="ids-error" ngProjectAs="ids-error" />
        </ids-form-field>

        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="overlayAnchor()"
            [cdkConnectedOverlayOpen]="isOpen()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayViewportMargin]="viewportMargin"
            (overlayOutsideClick)="closePanel()"
            (overlayKeydown)="onPanelKeydown($event)"
            (positionChange)="onPositionChange($event)"
        >
            <div
                cdkTrapFocus
                role="dialog"
                tabindex="-1"
                class="ids-floating-layer"
                [style.--ids-floating-layer-min-inline-size]="panelMinWidth()"
                animate.enter="ids-floating-layer-enter"
                animate.leave="ids-floating-layer-leave"
                [id]="panelId"
                [attr.aria-label]="panelLabel()"
                [attr.data-side]="side()"
            >
                <ids-color-panel [color]="hexColor() ?? colorWhenEmpty" (colorChange)="value.set($event)" />
            </div>
        </ng-template>
    `,
    styleUrls: [
        '../styles/shared/ids-field-control.css',
        '../styles/shared/typography/ids-type-value.css',
        '../styles/shared/ids-focus-ring.css',
        '../styles/shared/ids-floating-layer.css',
        '../styles/shared/ids-color-preview.css',
        './color-input.css',
    ],
})
export class IdsColorInput implements FormValueControl<string>, OverlayAnchorHost {
    /** Emitted on blur and when the panel closes. Marks the field as touched when bound with `[formField]`. */
    public readonly touch = output();

    /**
     * The color as `#RRGGBB`, or an empty string when the field is empty, for two-way binding with `[(value)]`.
     * Colors picked in the panel are applied while dragging.
     * Managed by the form when bound with `[formField]`.
     */
    public readonly value = model<string>('');

    /** Text above the field, also its accessible name. */
    public readonly label = input.required<string>();

    /** Hides the label visually; it still names the field for assistive technology. */
    public readonly hideLabel = input<boolean>(false, { transform: booleanAttribute });

    /** Blocks editing, keeps the panel closed and dims the field. Set by the form when bound with `[formField]`. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** Blocks editing and keeps the panel closed; the value stays readable, focusable and copyable. Set by the form when bound with `[formField]`. */
    public readonly readonly = input<boolean>(false, { transform: booleanAttribute });

    /** Marks the label with an asterisk. Set by the form when bound with `[formField]`. */
    public readonly required = input<boolean>(false, { transform: booleanAttribute });

    /** Hint shown while the value is empty. */
    public readonly placeholder = input<string>('');

    /** Shows the error state once `touched` is set. Set by the form when bound with `[formField]`. */
    public readonly invalid = input<boolean>(false, { transform: booleanAttribute });

    /** Allows `invalid` to show the error state. Set by the form when bound with `[formField]`. */
    public readonly touched = input<boolean>(false, { transform: booleanAttribute });

    protected readonly hexColor = computed(() => normalizeHex(this.value()));

    protected readonly showError = computed(() => this.invalid() && this.touched() && !this.disabled() && !this.readonly());

    protected readonly identifier = injectControlId((id) => `ids-color-input-${id}`);

    protected readonly errorsId = computed(() => formFieldErrorsId(this.identifier()));

    protected readonly i18n = injectIdsI18n(IDS_COLOR_INPUT_I18N);

    protected readonly panelId = `ids-color-input-panel-${inject(IdentityCounter).getNextIdNumber()}`;

    protected readonly panelLabel = computed(() => `${this.i18n().chooseColor}: ${this.label()}`);

    protected readonly colorWhenEmpty = COLOR_WHEN_EMPTY;

    protected readonly viewportMargin = OVERLAY_SPACING;

    protected readonly positions: ConnectedPosition[] = [
        { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
        { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom' },
    ];

    protected readonly side = signal<OverlaySide>('bottom');

    private readonly fieldWidth = signal<number>(0);

    protected readonly panelMinWidth = computed(() => `max(${PANEL_MIN_WIDTH}, ${this.fieldWidth()}px)`);

    private readonly editable = computed(() => !this.disabled() && !this.readonly());

    private readonly openState = linkedSignal<boolean, boolean>({ source: this.editable, computation: () => false });

    protected readonly isOpen = computed(() => this.openState() && this.editable());

    private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');

    private readonly formField = viewChild.required(IdsFormField);

    /** @internal */
    public readonly overlayAnchor = computed(() => this.formField().frame());

    protected onFieldKeydown(event: KeyboardEvent): void {
        if (['Enter', ' ', 'ArrowDown'].includes(event.key)) {
            event.preventDefault();
            this.openPanel();
        }
    }

    protected togglePanel(): void {
        if (this.isOpen()) {
            this.closePanel();
        } else {
            this.openPanel();
        }
    }

    private openPanel(): void {
        if (this.readonly()) {
            return;
        }

        this.fieldWidth.set(this.overlayAnchor().nativeElement.offsetWidth);
        this.openState.set(true);
    }

    protected closePanel(): void {
        this.openState.set(false);
        this.touch.emit();
    }

    protected onPanelKeydown(event: KeyboardEvent): void {
        if (event.key === 'Escape') {
            this.closePanel();
            this.field().nativeElement.focus();
        }
    }

    protected onPositionChange(change: ConnectedOverlayPositionChange): void {
        this.side.set(getOverlaySide(change.connectionPair));
    }
}
