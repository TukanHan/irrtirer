import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { ExpandablePanel } from './expandable-panel';

describe('ExpandablePanel', () => {
    it.each([
        { isOpen: true, inert: false },
        { isOpen: false, inert: true },
    ])('makes content inert: $inert when isOpen is $isOpen', async ({ isOpen, inert }) => {
        await render('<app-expandable-panel [isOpen]="isOpen"><button>Lorem</button></app-expandable-panel>', {
            imports: [ExpandablePanel],
            componentProperties: { isOpen },
        });

        const button = screen.getByRole('button', { name: 'Lorem' });

        expect(button.closest('[inert]') !== null).toBe(inert);
    });
});
