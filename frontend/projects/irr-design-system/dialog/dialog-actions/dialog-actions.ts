import { Component } from '@angular/core';

/** Row of actions at the end of a dialog opened with `IdsDialog`. */
@Component({
    selector: 'ids-dialog-actions',
    template: '<ng-content />',
    styleUrl: './dialog-actions.css',
})
export class IdsDialogActions {}
