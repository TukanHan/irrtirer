import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import JSZip from 'jszip';
import { beforeEach, describe, expect, it } from 'vitest';
import { ProjectArchive } from './project-archive';

describe('ProjectArchive', () => {
    let service: ProjectArchive;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideMockStore({}), provideHttpClient(), provideHttpClientTesting(), ProjectArchive],
        });
        service = TestBed.inject(ProjectArchive);
    });

    it('loads the example project from the app assets', async () => {
        const zip = new JSZip();
        zip.file('project.json', JSON.stringify({ config: { mosaicWidth: 100 }, tilesSets: [], sectors: [] }));
        zip.file('image.png', 'AAAA', { base64: true });
        const archive = await zip.generateAsync({ type: 'blob' });

        const loadedProject = service.loadExampleProject();
        TestBed.inject(HttpTestingController).expectOne('/irrtirer/assets/projects/example.irr').flush(archive);

        expect(await loadedProject).toEqual({
            config: { mosaicWidth: 100, base64Image: 'data:image/png;base64,AAAA' },
            tilesSets: [],
            sectors: [],
        });
    });
});
