import { FieldState, ValidationError } from '@angular/forms/signals';

export function getFieldErrorLabel(field: FieldState<unknown>, errorLabels: Record<string, () => string>): string | null {
    return getErrorLabel(field.errors(), errorLabels);
}

export function getErrorLabel(errors: ValidationError.WithFieldTree[], errorLabels: Record<string, () => string>): string | null {
    for (const { kind } of errors) {
        if (kind in errorLabels) {
            return errorLabels[kind]();
        }
    }

    return null;
}
