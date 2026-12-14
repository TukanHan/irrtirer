import { Component, DestroyRef, inject } from '@angular/core';
import { IdentityCounter } from 'irr-design-system/internal';
import { IdsDialogContainer } from '../dialog-container/dialog-container';

/**
 * Heading of a dialog opened with `IdsDialog`; it names the dialog.
 * Implements the title of the [APG Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
 */
@Component({
    selector: 'ids-dialog-title',
    template: `<h2 class="ids-dialog-title-heading ids-type-title" [id]="id"><ng-content /></h2>`,
    styleUrls: ['../../styles/shared/typography/ids-type-title.css', './dialog-title.css'],
})
export class IdsDialogTitle {
    protected readonly id = `ids-dialog-title-${inject(IdentityCounter).getNextIdNumber()}`;

    private readonly container = inject(IdsDialogContainer, { optional: true });

    constructor() {
        this.container?._addAriaLabelledBy(this.id);
        inject(DestroyRef).onDestroy(() => this.container?._removeAriaLabelledBy(this.id));
    }
}
