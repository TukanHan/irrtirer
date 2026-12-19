import { booleanAttribute, Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Clickable, IDS_NATIVE_CONTROL_HOST, NativeControlHost } from 'irr-design-system/internal';

export type IdsFramedButtonVariant = 'accent' | 'neutral' | 'danger';

/**
 * Pill button with a visible shape: a hairline frame in the neutral tone, a solid fill in the accent and danger tones. It fills the width of its host.
 * Renders a native `<button>`.
 */
@Component({
    selector: 'ids-framed-button',
    providers: [{ provide: IDS_NATIVE_CONTROL_HOST, useExisting: IdsFramedButton }],
    host: { '[attr.data-variant]': 'variant()' },
    template: `
        <button
            #control
            class="ids-action ids-focus-ring ids-type-label"
            [disabled]="disabled()"
            [type]="type()"
            [attr.aria-label]="ariaLabel() || null"
            [attr.aria-expanded]="expanded()"
            [attr.aria-pressed]="pressed()"
            (click)="clicked.emit($event)"
        >
            <ng-content />
        </button>
    `,
    styleUrls: [
        '../../styles/shared/ids-action.css',
        '../../styles/shared/ids-focus-ring.css',
        '../../styles/shared/typography/ids-type-label.css',
        './framed-button.css',
    ],
})
export class IdsFramedButton implements Clickable, NativeControlHost {
    /** Emitted when the button is activated by click, `Enter` or `Space`; never while disabled. */
    public readonly clicked = output<MouseEvent>();

    /** Blocks the button and dims it. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** Tone: `accent` for the primary action (one per view), `danger` for a destructive one. */
    public readonly variant = input<IdsFramedButtonVariant>('neutral');

    /** Native `type` of the inner button; `submit` and `reset` act on the enclosing form. */
    public readonly type = input<'button' | 'submit' | 'reset'>('button');

    /** Accessible name; required when the content is not text (e.g. icon only). */
    public readonly ariaLabel = input<string>('');

    /** Whether the content this button discloses is shown; leave unset when it discloses nothing. */
    public readonly expanded = input<boolean | undefined>(undefined);

    /** Whether this toggle button is on; leave unset when it is not a toggle. */
    public readonly pressed = input<boolean | undefined>(undefined);

    /** @internal */
    public readonly nativeControl = viewChild.required<ElementRef<HTMLButtonElement>>('control');
}
