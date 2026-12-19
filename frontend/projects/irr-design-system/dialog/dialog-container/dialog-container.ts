import { CdkDialogContainer } from '@angular/cdk/dialog';
import { CdkPortalOutlet } from '@angular/cdk/portal';
import { Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector: 'ids-dialog-container',
    imports: [CdkPortalOutlet],
    template: `
        <div class="ids-floating-layer ids-dialog-panel" animate.enter="ids-dialog-panel-enter">
            <ng-template cdkPortalOutlet />
        </div>
    `,
    styleUrls: ['../../styles/shared/ids-floating-layer.css', './dialog-container.css'],
    encapsulation: ViewEncapsulation.None,
})
export class IdsDialogContainer extends CdkDialogContainer {}
