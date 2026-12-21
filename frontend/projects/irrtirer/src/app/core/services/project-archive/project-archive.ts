import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Store } from '@ngrx/store';
import JSZip from 'jszip';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environment/environment';
import { saveAs } from '../../helpers/download-helper';
import { ImageHelper } from '../../helpers/image-helper';
import { MosaicProjectModel } from '../../models/mosaic-project.model';
import { selectMosaicProject } from '../../state/mosaic-project/mosaic-project.selectors';

const PROJECT_FORMAT: string = 'irr';

const EXAMPLE_PROJECT_URL: string = '/irrtirer/assets/projects/example.irr';

@Service({ autoProvided: false })
export class ProjectArchive {
    private readonly store = inject(Store);

    private readonly http = inject(HttpClient);

    private readonly project = this.store.selectSignal(selectMosaicProject);

    public saveProject(fileName: string): void {
        const {
            config: { base64Image, ...configRest },
            ...rest
        } = this.project();
        const project = {
            config: { ...configRest },
            ...rest,
            version: environment.version,
        };

        const zip = new JSZip();

        zip.file('project.json', JSON.stringify(project));

        const imageData = ImageHelper.base64ToUint8Array(base64Image);
        zip.file('image.png', imageData, { binary: true });

        zip.generateAsync({ type: 'blob', compression: 'DEFLATE' }).then((content) => {
            saveAs(content, `${fileName}.${PROJECT_FORMAT}`);
        });
    }

    public async loadExampleProject(): Promise<MosaicProjectModel> {
        const file = await firstValueFrom(this.http.get(EXAMPLE_PROJECT_URL, { responseType: 'blob' }));
        return this.loadProject(file);
    }

    public loadProject(file: Blob): Promise<MosaicProjectModel> {
        const zip = new JSZip();
        return file
            .arrayBuffer()
            .then((buffer) => {
                return zip.loadAsync(buffer);
            })
            .then((loadedZip) => {
                return Promise.all([loadedZip.file('project.json')?.async('string'), loadedZip.file('image.png')?.async('base64')]);
            })
            .then(([projectJson, imageData]) => {
                if (!projectJson) {
                    throw new Error('Brak pliku project.json w archiwum.');
                } else if (!imageData) {
                    throw new Error('Wystąpił problem z plikiem image.png');
                }

                const project: MosaicProjectModel = JSON.parse(projectJson);
                const base64Image = `data:image/png;base64,${imageData}`;

                return {
                    ...project,
                    config: {
                        ...project.config,
                        base64Image,
                    },
                };
            });
    }
}
