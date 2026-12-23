import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    selector: 'app-project',
    imports: [TranslatePipe],
    template: `<div class="heading-hero">{{ 'aboutProject.content' | translate }}</div>`,
    host: {
        class: 'flex h-full items-center justify-center bg-surface bg-radial-[ellipse_at_center] from-(--ids-color-accent)/2.5 to-transparent to-80%',
    },
})
export class Project {}
