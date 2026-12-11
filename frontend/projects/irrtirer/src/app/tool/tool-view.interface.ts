import { IActiveCanvas } from 'active-canvas';
import { CanvasAction } from './canvas-actions/canvas-action.interface';

export interface ToolViewInitSetting {
    canvasActions: CanvasAction[];
}

export interface ToolView {
    sectionEntered(activeCanvas: IActiveCanvas, shouldFocusOnObject: boolean): ToolViewInitSetting;
}
