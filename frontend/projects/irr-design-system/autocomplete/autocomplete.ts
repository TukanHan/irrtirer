import { CdkConnectedOverlay, ConnectedOverlayPositionChange, ConnectedPosition, ViewportMargin } from '@angular/cdk/overlay';
import { booleanAttribute, Component, computed, contentChildren, inject, input, linkedSignal, model, output, signal, viewChild } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { IdsFormField } from 'irr-design-system/form';
import {
    formFieldErrorsId,
    getOverlaySide,
    IdentityCounter,
    IdentityGenerator,
    IDS_OVERLAY_ANCHOR_HOST,
    injectControlId,
    OVERLAY_SPACING,
    OverlayAnchorHost,
    OverlaySide,
} from 'irr-design-system/internal';
import { IdsOption } from './option/option';
import { IDS_OPTION_PARENT, OptionParent } from './option/option-parent';

/**
 * Text field that suggests values from a list of `ids-option` while typing; any other text is accepted too.
 * Bind it to Signal Forms with `[formField]`. The app decides which options to show, e.g. filters them by `value`.
 * Implements the [APG Combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) with a listbox popup and list autocomplete.
 */
@Component({
    selector: 'ids-autocomplete',
    imports: [IdsFormField, CdkConnectedOverlay],
    hostDirectives: [{ directive: IdentityGenerator, inputs: ['id'] }],
    providers: [
        { provide: IDS_OVERLAY_ANCHOR_HOST, useExisting: IdsAutocomplete },
        { provide: IDS_OPTION_PARENT, useExisting: IdsAutocomplete },
    ],
    template: `
        <ids-form-field [label]="label()" [hideLabel]="hideLabel()" [required]="required()" [showError]="showError()" [id]="identifier()">
            <ng-content select="[idsPrefix]" ngProjectAs="[idsPrefix]" />
            <input
                [value]="value()"
                (input)="onInput($event)"
                (click)="open()"
                (keydown)="onKeydown($event)"
                (blur)="onBlur()"
                [disabled]="disabled()"
                [readonly]="readonly()"
                [attr.aria-readonly]="readonly() ? 'true' : null"
                [required]="required()"
                [placeholder]="placeholder()"
                role="combobox"
                aria-autocomplete="list"
                [attr.aria-expanded]="isOpen()"
                [attr.aria-controls]="isOpen() ? panelId : null"
                [attr.aria-activedescendant]="activeOption()?.optionId ?? null"
                [attr.aria-invalid]="showError() ? 'true' : null"
                [attr.aria-describedby]="showError() ? errorsId() : null"
                type="text"
                autocomplete="off"
                class="ids-field-control ids-type-value"
                [id]="identifier()"
            />
            <ng-content select="[idsSuffix]" ngProjectAs="[idsSuffix]" />
            <ng-content select="ids-error" ngProjectAs="ids-error" />
        </ids-form-field>

        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="overlayAnchor()"
            [cdkConnectedOverlayOpen]="isOpen()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayViewportMargin]="viewportMargin"
            (positionChange)="onPositionChange($event)"
        >
            <div
                role="listbox"
                [style.--ids-floating-layer-min-inline-size]="panelMinWidth() + 'px'"
                tabindex="-1"
                (mousedown)="$event.preventDefault()"
                class="ids-floating-layer ids-autocomplete-panel"
                animate.enter="ids-floating-layer-enter"
                animate.leave="ids-floating-layer-leave"
                [id]="panelId"
                [attr.aria-label]="label()"
                [attr.data-side]="side()"
            >
                <ng-content />
            </div>
        </ng-template>
    `,
    styleUrls: [
        '../styles/shared/ids-field-control.css',
        '../styles/shared/typography/ids-type-value.css',
        '../styles/shared/ids-floating-layer.css',
        './autocomplete.css',
    ],
})
export class IdsAutocomplete implements FormValueControl<string>, OverlayAnchorHost, OptionParent {
    /** Emitted on blur. Marks the field as touched when bound with `[formField]`. */
    public readonly touch = output();

    /** The entered or chosen text, for two-way binding with `[(value)]`. Managed by the form when bound with `[formField]`. */
    public readonly value = model<string>('');

    /** Text above the field, also its accessible name and the name of the list. */
    public readonly label = input.required<string>();

    /** Hides the label visually; it still names the field for assistive technology. */
    public readonly hideLabel = input<boolean>(false, { transform: booleanAttribute });

    /** Blocks editing, keeps the list closed and dims the field. Set by the form when bound with `[formField]`. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** Blocks editing and keeps the list closed; the value stays readable, focusable and copyable. Set by the form when bound with `[formField]`. */
    public readonly readonly = input<boolean>(false, { transform: booleanAttribute });

    /** Marks the label with an asterisk. Set by the form when bound with `[formField]`. */
    public readonly required = input<boolean>(false, { transform: booleanAttribute });

    /** Hint shown while the value is empty. */
    public readonly placeholder = input<string>('');

    /** Shows the error state once `touched` is set. Set by the form when bound with `[formField]`. */
    public readonly invalid = input<boolean>(false, { transform: booleanAttribute });

    /** Allows `invalid` to show the error state. Set by the form when bound with `[formField]`. */
    public readonly touched = input<boolean>(false, { transform: booleanAttribute });

    protected readonly showError = computed(() => this.invalid() && this.touched() && !this.disabled() && !this.readonly());

    protected readonly identifier = injectControlId((id) => `ids-autocomplete-${id}`);

    protected readonly errorsId = computed(() => formFieldErrorsId(this.identifier()));

    protected readonly panelId = `ids-autocomplete-panel-${inject(IdentityCounter).getNextIdNumber()}`;

    protected readonly viewportMargin: ViewportMargin = { top: OVERLAY_SPACING, bottom: OVERLAY_SPACING };

    protected readonly positions: ConnectedPosition[] = [
        { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
        { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom' },
    ];

    protected readonly side = signal<OverlaySide>('bottom');

    protected readonly panelMinWidth = signal<number>(0);

    private readonly options = contentChildren(IdsOption, { descendants: true });

    private readonly editable = computed(() => !this.disabled() && !this.readonly());

    private readonly openState = linkedSignal<boolean, boolean>({ source: this.editable, computation: () => false });

    protected readonly isOpen = computed(() => this.openState() && this.options().length > 0 && this.editable());

    private readonly activeState = linkedSignal<boolean, IdsOption | null>({ source: this.editable, computation: () => null });

    /** @internal */
    public readonly activeOption = computed(() => {
        const active = this.activeState();
        return active && this.isOpen() && this.enabledOptions().includes(active) ? active : null;
    });

    private readonly enabledOptions = computed(() => this.options().filter((option) => !option.disabled()));

    private readonly formField = viewChild.required(IdsFormField);

    /** @internal */
    public readonly overlayAnchor = computed(() => this.formField().frame());

    /** @internal */
    public selectOption(option: IdsOption): void {
        this.value.set(option.value());
        this.close();
    }

    protected open(): void {
        if (this.isOpen()) {
            return;
        }
        this.panelMinWidth.set(this.overlayAnchor().nativeElement.getBoundingClientRect().width);
        this.openState.set(true);
    }

    private close(): void {
        this.openState.set(false);
        this.activeState.set(null);
    }

    protected onInput(event: Event): void {
        this.value.set((event.target as HTMLInputElement).value);
        this.activeState.set(null);
        this.open();
    }

    protected onBlur(): void {
        this.close();
        this.touch.emit();
    }

    protected onKeydown(event: KeyboardEvent): void {
        if (this.readonly()) {
            return;
        }

        switch (event.key) {
            case 'ArrowDown':
                if (event.altKey) {
                    this.open();
                } else {
                    this.moveActive(1);
                }
                break;
            case 'ArrowUp':
                if (event.altKey) {
                    this.close();
                } else {
                    this.moveActive(-1);
                }
                break;
            case 'Enter':
                this.chooseActive(event);
                return;
            case 'Escape':
                if (this.isOpen()) {
                    this.close();
                } else {
                    this.value.set('');
                }
                break;
            case 'ArrowLeft':
            case 'ArrowRight':
            case 'Home':
            case 'End':
                this.activeState.set(null);
                return;
            default:
                return;
        }
        event.preventDefault();
    }

    private moveActive(step: 1 | -1): void {
        this.open();
        const enabled = this.enabledOptions();
        if (enabled.length === 0) {
            return;
        }

        const current = this.activeOption() ? enabled.indexOf(this.activeOption()!) : -1;
        const next = current === -1 ? (step === 1 ? 0 : enabled.length - 1) : (current + step + enabled.length) % enabled.length;
        this.activeState.set(enabled[next]);
    }

    private chooseActive(event: KeyboardEvent): void {
        const active = this.activeOption();
        if (active) {
            event.preventDefault();
            this.selectOption(active);
        }
    }

    protected onPositionChange(change: ConnectedOverlayPositionChange): void {
        this.side.set(getOverlaySide(change.connectionPair));
    }
}
