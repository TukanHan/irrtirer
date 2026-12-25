import { IActiveCanvas } from 'active-canvas';
import { CanvasAction } from './canvas-actions/canvas-action.interface';

export interface ToolViewInitSetting {
    canvasActions: CanvasAction[];
}

export interface ToolView {
    /** The canvas still shows the previous view. Remove its objects once this view is ready to draw its own. */
    sectionEntered(activeCanvas: IActiveCanvas, shouldFocusOnObject: boolean): ToolViewInitSetting;
}
