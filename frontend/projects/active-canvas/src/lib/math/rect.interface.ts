import { Size } from './size.interface';
import { IVector } from './vector.interface';

/** The position is the top left corner. */
export interface Rect extends IVector, Size {}
