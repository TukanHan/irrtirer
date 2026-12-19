import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { ComponentType } from '@angular/cdk/portal';
import { inject, Service } from '@angular/core';
import { IdsDialogContainer } from './dialog-container/dialog-container';

export interface IdsDialogConfig<D> {
    /** Injected into the dialog component with `IDS_DIALOG_DATA`. */
    data?: D;
}

/**
 * Opens a component as a modal dialog; build its content from `ids-dialog-title`, `ids-dialog-content` and `ids-dialog-actions`.
 * Implements the [APG Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
 */
@Service()
export class IdsDialog {
    private readonly dialog = inject(Dialog);

    /** Opens `component` in a dialog; `R` is the result the dialog closes with. */
    public open<R = unknown, D = unknown, C = unknown>(component: ComponentType<C>, config?: IdsDialogConfig<D>): DialogRef<R, C> {
        return this.dialog.open<R, D, C>(component, {
            data: config?.data,
            container: IdsDialogContainer,
            backdropClass: 'ids-dialog-backdrop',
            providers: (_dialogRef, _config, container) => [{ provide: IdsDialogContainer, useValue: container }],
        });
    }
}
