import { Size } from './size.interface';
import { Vector } from './vector';

/** The position is the top left corner. */
export interface Rect extends Vector, Size {}
