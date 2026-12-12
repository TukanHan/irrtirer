import { afterRenderEffect, booleanAttribute, Component, computed, ElementRef, inject, input } from '@angular/core';
import { IdentityCounter } from 'irr-design-system/internal';
import { IDS_OPTION_PARENT } from './option-parent';

/** Suggestion in an `ids-autocomplete`. Choosing it writes its `value` into the field. */
@Component({
    selector: 'ids-option',
    host: { '(mousedown)': '$event.preventDefault()', '(click)': 'select()' },
    template: `
        <div
            role="option"
            class="ids-option ids-item ids-focus-ring ids-type-body"
            [attr.aria-selected]="active()"
            [id]="optionId"
            [attr.aria-disabled]="disabled() ? 'true' : null"
        >
            <ng-content />
        </div>
    `,
    styleUrls: [
        '../../styles/shared/typography/ids-type-body.css',
        '../../styles/shared/ids-item.css',
        '../../styles/shared/ids-focus-ring.css',
        './option.css',
    ],
})
export class IdsOption {
    /** Text written into the field when the option is chosen. */
    public readonly value = input.required<string>();

    /** Blocks choosing the option and dims it. */
    public readonly disabled = input<boolean>(false, { transform: booleanAttribute });

    /** @internal */
    public readonly optionId = `ids-option-${inject(IdentityCounter).getNextIdNumber()}`;

    private readonly parent = inject(IDS_OPTION_PARENT);

    private readonly host = inject(ElementRef<HTMLElement>);

    protected readonly active = computed(() => this.parent.activeOption() === this);

    constructor() {
        afterRenderEffect(() => {
            if (this.active()) {
                this.host.nativeElement.scrollIntoView({ block: 'nearest' });
            }
        });
    }

    protected select(): void {
        if (!this.disabled()) {
            this.parent.selectOption(this);
        }
    }
}
