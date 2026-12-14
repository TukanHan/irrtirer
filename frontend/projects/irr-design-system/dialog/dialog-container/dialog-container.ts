import { CdkDialogContainer } from '@angular/cdk/dialog';
import { CdkPortalOutlet } from '@angular/cdk/portal';
import { Component } from '@angular/core';

@Component({
    selector: 'ids-dialog-container',
    imports: [CdkPortalOutlet],
    template: `
        <div class="ids-floating-layer ids-dialog-panel" animate.enter="ids-floating-layer-enter">
            <ng-template cdkPortalOutlet />
        </div>
    `,
    styleUrls: ['../../styles/shared/ids-floating-layer.css', './dialog-container.css'],
})
export class IdsDialogContainer extends CdkDialogContainer {}
