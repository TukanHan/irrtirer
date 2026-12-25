import { describe, expect, it } from 'vitest';
import { truncateText } from './text-helper';

const measureWidth = (text: string): number => text.length * 10;

describe('truncateText', () => {
    it.each([
        { name: 'keeps text that fits', text: 'Marmur', maxWidth: 60, expected: 'Marmur' },
        { name: 'cuts text that is too long', text: 'Marmur', maxWidth: 50, expected: 'Marm…' },
        { name: 'leaves no space before the ellipsis', text: 'Marmur biały', maxWidth: 80, expected: 'Marmur…' },
        { name: 'returns the ellipsis when nothing else fits', text: 'Marmur', maxWidth: 5, expected: '…' },
    ])('$name', ({ text, maxWidth, expected }) => {
        expect(truncateText(text, maxWidth, measureWidth)).toBe(expected);
    });
});
