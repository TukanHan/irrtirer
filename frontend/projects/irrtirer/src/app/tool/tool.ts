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
import { CanvasAction } from './canvas-actions/canvas-action.interface';
import { CanvasActions } from './canvas-actions/canvas-actions';
import { CanvasToolkit } from './canvas-toolkit';
import { NoiseBackground } from './noise-background/noise-background';
import { ToolView } from './tool-view.interface';
import { ViewportSize } from './viewport-size/viewport-size';

@Component({
    selector: 'app-tool',
    imports: [AsyncPipe, IdsSideNav, IdsSideNavItem, RouterOutlet, CanvasActions, ViewportSize, ActiveCanvas, NoiseBackground],
    providers: [CanvasToolkit, ProjectArchive],
    template: `
        <ids-side-nav>
            <ids-side-nav-item link="config" icon="flowsheet" [label]="translate.instant('tool.nav.project')" />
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
        <div class="relative isolate flex flex-col w-full">
            <app-noise-background />
            <div class="flex flex-row w-full flex-1 overflow-hidden">
                <div class="relative flex flex-1">
                    <ac-active-canvas
                        #activeCanvas
                        class="flex flex-1 [--ac-snapshot-background:var(--color-canvas)] [--ac-grid-color:var(--color-canvas-grid)] [--ac-focus-ring-color:var(--ids-color-focus)]"
                        aria-keyshortcuts="Control+Space Shift+1"
                        [attr.aria-label]="translate.instant('tool.canvas')"
                    />
                    <app-canvas-actions class="absolute top-5 left-5" [actions]="canvasActions()" [canvas]="activeCanvas" />
                    <app-viewport-size class="absolute bottom-5 left-5" [size]="viewportSize()" />
                </div>
                <div
                    class="relative w-[250px] shrink-0 shadow-panel-cast overflow-x-hidden overflow-y-auto border-l border-panel-line bg-panel px-3 py-5"
                >
                    <router-outlet (activate)="onActivate($event)" (deactivate)="onDeactivate()" />
                </div>
            </div>
        </div>
    `,
    host: { class: 'relative flex h-full overlay-shadow-under-bar' },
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

    protected readonly canvasActions = signal<CanvasAction[]>([]);

    private readonly theme = inject(ThemeSwitcher).theme;

    protected readonly themeChangeEffect = afterRenderEffect(() => {
        this.theme();
        this.activeCanvas().redraw();
    });

    private wasInitialized: boolean = false;

    protected onActivate(view: ToolView): void {
        const viewSetting = view.sectionEntered(this.activeCanvas(), !this.wasInitialized);
        this.canvasActions.set(viewSetting.canvasActions);
        this.wasInitialized = true;
    }

    protected onDeactivate(): void {
        this.canvasActions.set([]);
    }
}
