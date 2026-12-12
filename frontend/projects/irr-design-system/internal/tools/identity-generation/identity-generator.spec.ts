import { Component, input } from '@angular/core';
import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { IdentityGenerator, injectControlId } from './identity-generator';

@Component({
    selector: 'ids-test-control',
    hostDirectives: [{ directive: IdentityGenerator, inputs: ['id'] }],
    template: `<input [id]="identifier()" [attr.aria-label]="label()" />`,
})
class TestControl {
    public readonly label = input.required<string>();

    protected readonly identifier = injectControlId((id) => `ids-test-control-${id}`);
}

describe('IdentityGenerator', () => {
    it('generates an id only for a control without one', async () => {
        await render('<ids-test-control label="Lorem" id="ipsum" /><ids-test-control label="Dolor" />', { imports: [TestControl] });

        expect(screen.getByRole('textbox', { name: 'Lorem' }).id).toBe('ipsum');
        expect(screen.getByRole('textbox', { name: 'Dolor' }).id).toBe('ids-test-control-1');
    });

    it('falls back to one generated id when the bound id is cleared', async () => {
        const { rerender } = await render('<ids-test-control label="Lorem" [id]="id" />', {
            imports: [TestControl],
            componentProperties: { id: '' },
        });
        const field = screen.getByRole('textbox', { name: 'Lorem' });

        await rerender({ componentProperties: { id: 'ipsum' }, partialUpdate: true });
        await rerender({ componentProperties: { id: '' }, partialUpdate: true });

        expect(field.id).toBe('ids-test-control-1');
    });

    it('moves the id from the host to the control', async () => {
        const { container } = await render('<ids-test-control label="Lorem" id="ipsum" />', { imports: [TestControl] });

        expect(Array.from(container.querySelectorAll('#ipsum'))).toEqual([screen.getByRole('textbox', { name: 'Lorem' })]);
    });
});
