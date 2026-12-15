import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { activeCanvas } from '../../../test-data/active-canvas.data';
import { imageObjectMock } from '../../../test-data/image-object.data';
import { faceSector } from '../../../test-data/sector.data';
import { CanvasToolkit } from '../canvas-toolkit';
import { MosaicGeneration } from './mosaic-generation';
import { MosaicGenerationHub } from './mosaic-generation-hub';

const initialState = {
    mosaicProject: {
        sectors: [faceSector],
        config: {},
    },
};

describe('MosaicGeneration', () => {
    let component: MosaicGeneration;
    let fixture: ComponentFixture<MosaicGeneration>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [MosaicGeneration],
            providers: [provideMockStore({ initialState }), provideTranslateService({}), { provide: CanvasToolkit, useValue: {} }],
        }).compileComponents();

        vi.spyOn(CanvasToolkit, 'createImageObject').mockResolvedValue(imageObjectMock);
        const pendingConnection = new Promise<void>(() => {});
        vi.spyOn(MosaicGenerationHub.prototype, 'startConnection').mockReturnValue(pendingConnection);

        fixture = TestBed.createComponent(MosaicGeneration);
        component = fixture.componentInstance;
        component.sectionEntered(activeCanvas, true);
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
