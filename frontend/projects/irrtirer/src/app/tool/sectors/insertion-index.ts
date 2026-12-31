import { Vector } from 'active-canvas';

/** Place of a new vertex: right after the selected one, or at the beginning when none is selected. */
export function getInsertionIndex(vertices: Vector[], selectedVertex: Vector | null): number {
    return selectedVertex ? vertices.indexOf(selectedVertex) + 1 : 0;
}
