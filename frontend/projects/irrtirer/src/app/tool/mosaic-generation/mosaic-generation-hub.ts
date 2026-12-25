import { Service } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { fromEventPattern, Observable, tap } from 'rxjs';
import { BackendAddress } from '../../core/constants/api';
import {
    InitMosaicGenerationRequestModel,
    SectionGenerationResult,
    SectorTriangulationMeshPartsModel,
    TileRequestModel,
} from '../../core/models/api/api.models';

@Service()
export class MosaicGenerationHub {
    private readonly hubConnection = new signalR.HubConnectionBuilder()
        .withUrl(`${BackendAddress}/process-hub`, {
            skipNegotiation: true,
            transport: signalR.HttpTransportType.WebSockets,
        })
        .build();

    public readonly sectionsMeshReceived$ = this.receive<SectorTriangulationMeshPartsModel[]>('ReceiveMosaicSectorsMesh').pipe(
        tap((sectionsMesh) => sectionsMesh.forEach((sectionMesh) => SectorTriangulationMeshPartsModel.restore(sectionMesh))),
    );

    public readonly sectionGenerated$ = this.receive<SectionGenerationResult>('ReceiveMosaicSectionTiles');

    public readonly generationFinished$ = this.receive<void>('ReceiveFinishNotification');

    public readonly generationAbortedWithError$ = this.receive<void>('AbortGenerationInErrorCase');

    public startLongRunningTask(tiles: TileRequestModel[]): Promise<void> {
        return this.hubConnection.invoke('StartMosaicGeneration', tiles);
    }

    public initMosaicTriangulation(initMosaicGenerationRequest: InitMosaicGenerationRequestModel): Promise<void> {
        return this.hubConnection.invoke('InitMosaicTriangulation', initMosaicGenerationRequest);
    }

    public async restartConnection(): Promise<void> {
        await this.hubConnection.stop();
        await this.hubConnection.start();
    }

    public stopConnection(): Promise<void> {
        return this.hubConnection.stop();
    }

    private receive<T>(methodName: string): Observable<T> {
        return fromEventPattern<T>(
            (handler) => this.hubConnection.on(methodName, handler),
            (handler) => this.hubConnection.off(methodName, handler),
        );
    }
}
