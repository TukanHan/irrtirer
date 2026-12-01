import { booleanAttribute, Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Clickable, IDS_NATIVE_CONTROL_HOST, NativeControlHost } from 'irr-design-system/internal';

/**
 * Borderless pill button whose surface shows only on hover. Fits icon-only actions and actions inside other controls.
 * Renders a native `<button>`.
 */
@Component({
    selector: 'ids-flat-button',
    providers: [{ provide: IDS_NATIVE_CONTROL_HOST, useExisting: IdsFlatButton }],
    template: `
        <button
            #control
            class="ids-action ids-focus-ring ids-type-label-lg"
            [disabled]="disabled()"
            [type]="type()"
            [attr.aria-label]="ariaLabel() || null"
            (click)="clicked.emit($event)"
        >
            <ng-content />
        </button>
    `,
    styleUrls: [
        '../../styles/shared/ids-action.css',
        '../../styles/shared/ids-focus-ring.css',
        '../../styles/shared/typography/ids-type-label-lg.css',
        './flat-button.css',
    ],
})
export class IdsFlatButton implements Clickable, NativeControlHost {
    /** Emitted when the button is activated by click, `Enter` or `Space`; never while disabled. */
    public readonly clicked = output<MouseEvent>();

    /** Blocks the button and dims it. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** Native `type` of the inner button; `submit` and `reset` act on the enclosing form. */
    public readonly type = input<'button' | 'submit' | 'reset'>('button');

    /** Accessible name; required when the content is not text (e.g. icon only). */
    public readonly ariaLabel = input<string>('');

    /** @internal */
    public readonly nativeControl = viewChild.required<ElementRef<HTMLButtonElement>>('control');
}
