import { Component } from '@angular/core';

/** Error message of a form input; projected into it and shown below the field while the input shows its errors. */
@Component({
    selector: 'ids-error',
    template: `<ng-content />`,
    styleUrls: ['../../styles/shared/typography/ids-type-caption.css', './error.css'],
    host: { class: 'ids-type-caption' },
})
export class IdsError {}
