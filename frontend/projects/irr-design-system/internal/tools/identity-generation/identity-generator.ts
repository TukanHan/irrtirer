import { computed, Directive, inject, input, Signal } from '@angular/core';
import { IdentityCounter } from './identity-counter';

@Directive({
    selector: '[idsIdentityGenerator]',
    host: { '[attr.id]': 'null' },
})
export class IdentityGenerator {
    private readonly counterService = inject(IdentityCounter);

    /** `id` of the control's native element; generated when not set. */
    public readonly id = input<string | undefined>(undefined);

    public getIdentifier(fallback: (id: number) => string): Signal<string> {
        let generatedId: string | undefined;
        return computed(() => this.id() || (generatedId ??= fallback(this.counterService.getNextIdNumber())));
    }
}

export function injectControlId(fallback: (id: number) => string): Signal<string> {
    const identityGenerator = inject(IdentityGenerator);
    return identityGenerator.getIdentifier(fallback);
}
