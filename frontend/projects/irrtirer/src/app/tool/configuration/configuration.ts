import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { skip } from 'rxjs';
import { IActiveCanvas, Vector } from 'active-canvas';
import { MosaicConfig } from '../../core/models/mosaic-project.model';
import { selectMosaicConfig } from '../../core/state/mosaic-project/mosaic-project.selectors';
import { ImageObject } from '../../shared/canvas-objects/image-object';
import { CanvasAction } from '../canvas-actions/canvas-action.interface';
import { CanvasToolkit } from '../canvas-toolkit';
import { ToolView, ToolViewInitSetting } from '../tool-view.interface';
import { ConfigurationEventBus } from './configuration-event-bus';

@Component({
    selector: 'app-configuration',
    imports: [RouterOutlet],
    providers: [ConfigurationEventBus],
    template: `<router-outlet (activate)="onRouterChange()" />`,
    host: { class: 'block' },
})
export class Configuration implements ToolView {
    private readonly store = inject(Store);

    private readonly destroyRef = inject(DestroyRef);

    private readonly configEventBus = inject(ConfigurationEventBus);

    private readonly canvasToolkit = inject(CanvasToolkit);

    protected readonly mosaicConfig = this.store.selectSignal(selectMosaicConfig);

    private readonly imageObject = signal<ImageObject | null>(null);

    private readonly imageChanged$ = toObservable(this.configEventBus.imageChange);

    protected readonly canvasActions: CanvasAction[] = [
        {
            iconName: 'crop',
            tooltipKey: 'tool.ribbon.takeSnapshot',
            visibility: signal('enabled'),
            onClick: () => this.canvasToolkit.openTakeSnapshotDialog(this.activeCanvas, 'configuration_snapshot.png'),
        },
        {
            iconName: 'recenter',
            tooltipKey: 'tool.ribbon.focusOnImage',
            visibility: computed(() => (this.imageObject() ? 'enabled' : 'disabled')),
            onClick: () => this.focusOnImage(this.imageObject()!),
        },
    ];

    private activeCanvas!: IActiveCanvas;

    public sectionEntered(activeCanvas: IActiveCanvas, shouldFocusOnObject: boolean): ToolViewInitSetting {
        this.activeCanvas = activeCanvas;

        this.imageChanged$.pipe(takeUntilDestroyed(this.destroyRef), skip(1)).subscribe((imageChange) => {
            const shouldFocus = imageChange.shouldFocus || shouldFocusOnObject;
            this.drawImage(imageChange.mosaicConfig, shouldFocus);
        });

        return { canvasActions: this.canvasActions };
    }

    private async drawImage(mosaicConfig: MosaicConfig | null, focusOn: boolean): Promise<void> {
        const imageObject = mosaicConfig ? await CanvasToolkit.createImageObject(mosaicConfig) : null;
        if (this.destroyRef.destroyed) {
            return;
        }

        this.activeCanvas.removeObjects();
        this.imageObject.set(imageObject);

        if (imageObject) {
            this.activeCanvas.addCanvasObject(imageObject);

            if (focusOn) {
                this.focusOnImage(imageObject);
            }
        }
    }

    private focusOnImage(imageObject: ImageObject): void {
        const zoom = CanvasToolkit.calculateZoomForImage(imageObject.size, this.activeCanvas.viewport());
        this.activeCanvas.setViewport(zoom, Vector.zero);
    }

    protected onRouterChange(): void {
        this.configEventBus.emitImageChange(this.mosaicConfig()!, false);
    }
}
