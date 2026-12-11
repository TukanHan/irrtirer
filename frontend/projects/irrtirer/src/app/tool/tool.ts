import { AsyncPipe } from '@angular/common';
import { afterRenderEffect, Component, computed, DestroyRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { map } from 'rxjs';
import { ActiveCanvas } from 'active-canvas';
import { IdsSideNav, IdsSideNavItem } from 'irr-design-system/side-nav';
import { ProjectArchive } from '../core/services/project-archive/project-archive';
import { ThemeSwitcher } from '../core/services/theme-switcher/theme-switcher';
import { selectMosaicProject, selectSectors } from '../core/state/mosaic-project/mosaic-project.selectors';
import { CanvasToolkit } from './canvas-toolkit';
import { Ribbon } from './ribbon/ribbon';
import { RibbonAction } from './ribbon/ribbon-action.interface';
import { ToolView } from './tool-view.interface';

@Component({
    selector: 'app-tool',
    imports: [AsyncPipe, IdsSideNav, IdsSideNavItem, RouterOutlet, Ribbon, ActiveCanvas],
    providers: [CanvasToolkit, ProjectArchive],
    template: `
        <ids-side-nav>
            <ids-side-nav-item link="config" icon="flowsheet" [label]="translate.instant('tool.nav.projectSettings')" />
            <ids-side-nav-item
                link="tray"
                icon="dashboard"
                [label]="translate.instant('tool.nav.tileTrey')"
                [disabled]="tilesLinkDisabled$ | async"
            />
            <ids-side-nav-item
                link="sectors"
                icon="view_in_ar"
                [label]="translate.instant('tool.nav.sectors')"
                [disabled]="sectorsLinkDisabled$ | async"
            />
            <ids-side-nav-item
                link="generating"
                icon="rocket_launch"
                [label]="translate.instant('tool.nav.generation')"
                [disabled]="mosaicGeneratingLinkDisabled$ | async"
            />
        </ids-side-nav>
        <div class="flex flex-col w-full">
            <app-ribbon class="bg-ribbon" [actions]="ribbonActions()" [viewportSize]="viewportSize()" />
            <div class="flex flex-row w-full flex-1 overflow-hidden">
                <ac-active-canvas
                    #activeCanvas
                    class="flex flex-1 [--ac-background:var(--color-canvas)] [--ac-grid-color:var(--color-canvas-grid)]"
                />
                <div class="w-[250px] border-l border-line bg-panel">
                    <router-outlet (activate)="onActivate($event)" (deactivate)="onDeactivate()" />
                </div>
            </div>
        </div>
    `,
    host: { class: 'flex h-full' },
})
export class Tool {
    private readonly store = inject(Store);

    protected readonly translate = inject(TranslateService);

    private readonly destroyRef = inject(DestroyRef);

    protected readonly tilesLinkDisabled$ = this.store.select(selectMosaicProject).pipe(
        takeUntilDestroyed(this.destroyRef),
        map((mosaicProject) => !mosaicProject),
    );

    protected readonly sectorsLinkDisabled$ = this.store.select(selectMosaicProject).pipe(
        takeUntilDestroyed(this.destroyRef),
        map((mosaicProject) => !mosaicProject),
    );

    protected readonly mosaicGeneratingLinkDisabled$ = this.store.select(selectSectors).pipe(
        takeUntilDestroyed(this.destroyRef),
        map((sectors) => !sectors.length),
    );

    protected readonly activeCanvas = viewChild.required<ActiveCanvas>('activeCanvas');

    protected readonly viewportSize = computed(() => this.activeCanvas().viewport().cmSize);

    protected readonly ribbonActions = signal<RibbonAction[]>([]);

    private readonly theme = inject(ThemeSwitcher).theme;

    protected readonly themeChangeEffect = afterRenderEffect(() => {
        this.theme();
        this.activeCanvas().redraw();
    });

    private wasInitialized: boolean = false;

    protected onActivate(view: ToolView): void {
        const viewSetting = view.sectionEntered(this.activeCanvas(), !this.wasInitialized);
        this.ribbonActions.set(viewSetting.ribbon);
        this.wasInitialized = true;
    }

    protected onDeactivate(): void {
        this.ribbonActions.set([]);
        this.activeCanvas().removeObjects();
    }
}
