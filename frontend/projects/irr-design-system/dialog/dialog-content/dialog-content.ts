import { Component } from '@angular/core';

/** Body of a dialog opened with `IdsDialog`. */
@Component({
    selector: 'ids-dialog-content',
    host: { class: 'ids-type-body' },
    template: '<ng-content />',
    styleUrls: ['../../styles/shared/typography/ids-type-body.css', './dialog-content.css'],
})
export class IdsDialogContent {}
