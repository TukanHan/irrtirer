import { DialogRef } from '@angular/cdk/dialog';
import { Component, DestroyRef, inject } from '@angular/core';
import { IdsFlatButton } from 'irr-design-system/action';
import { IdsIcon } from 'irr-design-system/icon';
import { IdentityCounter } from 'irr-design-system/internal';
import { IdsDialogContainer } from '../dialog-container/dialog-container';

/**
 * Heading of a dialog opened with `IdsDialog`; it names the dialog and carries the close button, which closes it without a result.
 * Implements the title of the [APG Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
 */
@Component({
    selector: 'ids-dialog-title',
    imports: [IdsFlatButton, IdsIcon],
    template: `
        <h2 class="ids-dialog-title-heading ids-type-title" [id]="id"><ng-content /></h2>
        <ids-flat-button class="ids-dialog-title-close" ariaLabel="Close" (clicked)="dialogRef?.close()">
            <ids-icon name="close" />
        </ids-flat-button>
    `,
    styleUrls: ['../../styles/shared/typography/ids-type-title.css', './dialog-title.css'],
})
export class IdsDialogTitle {
    protected readonly id = `ids-dialog-title-${inject(IdentityCounter).getNextIdNumber()}`;

    protected readonly dialogRef = inject(DialogRef, { optional: true });

    private readonly container = inject(IdsDialogContainer, { optional: true });

    constructor() {
        this.container?._addAriaLabelledBy(this.id);
        inject(DestroyRef).onDestroy(() => this.container?._removeAriaLabelledBy(this.id));
    }
}
