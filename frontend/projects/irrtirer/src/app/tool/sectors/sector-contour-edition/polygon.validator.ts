import { Signal } from '@angular/core';
import { SchemaPath, validate } from '@angular/forms/signals';
import { Vector } from 'active-canvas';
import { getEdgeCrossings } from '../../../core/helpers/polygon/edge-crossings';

export function polygonValidator(field: SchemaPath<Vector[]>): void {
    validate(field, ({ value }) => polygonValidationFunc(value));
}

export function polygonValidationFunc(value: Signal<Vector[]>): { kind: string } | null {
    if (value().length < 3) {
        return { kind: 'tooFewVertices' };
    }

    if (getEdgeCrossings(value()).length > 0) {
        return { kind: 'edgesIntersect' };
    }

    return null;
}
