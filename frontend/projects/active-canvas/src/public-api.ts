/*
 * Public API Surface of active-canvas
 */

export { ActiveCanvas } from './lib/active-canvas/active-canvas';
export { type CanvasApi, type CanvasToImageOptions } from './lib/active-canvas/canvas-api';
export { type CanvasOptions } from './lib/active-canvas/canvas-options';

export { CanvasColor } from './lib/objects/base/canvas-color';
export { CanvasObject, type ObjectHtml } from './lib/objects/base/canvas-object';
export { type CanvasRenderingContext } from './lib/objects/base/canvas-rendering-context';
export { TransformedObject } from './lib/objects/base/transformed-object';
export { FramePart, type FrameStyle } from './lib/objects/parts/frame-part';
export { TextPart, type TextStyle } from './lib/objects/parts/text-part';

export { Transition } from './lib/motion/transition';

export { Bounds } from './lib/geometry/bounds';
export { type Rect } from './lib/geometry/rect';
export { type Size } from './lib/geometry/size';
export { Vector } from './lib/geometry/vector';

export { Viewport } from './lib/viewport/viewport';
