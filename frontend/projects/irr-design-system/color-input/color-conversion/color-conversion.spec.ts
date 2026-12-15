import { describe, expect, it } from 'vitest';
import { hexToHsv, hsvToHex, normalizeHex } from './color-conversion';

describe('normalizeHex', () => {
    it.each([
        { text: '#2c96d3', expected: '#2C96D3' },
        { text: '2c96d3', expected: '#2C96D3' },
        { text: '#1af', expected: '#11AAFF' },
        { text: '  #2C96D3 ', expected: '#2C96D3' },
    ])('normalizes "$text" to $expected', ({ text, expected }) => {
        expect(normalizeHex(text)).toBe(expected);
    });

    it.each(['', '#', '#12', '#12345', '#1234567', '#GGGGGG', 'red'])('rejects "%s"', (text) => {
        expect(normalizeHex(text)).toBeNull();
    });
});

describe('HSV conversion', () => {
    const colors = [
        { hex: '#000000', hsv: { hue: 0, saturation: 0, value: 0 } },
        { hex: '#FFFFFF', hsv: { hue: 0, saturation: 0, value: 1 } },
        { hex: '#FF0000', hsv: { hue: 0, saturation: 1, value: 1 } },
        { hex: '#FFFF00', hsv: { hue: 60, saturation: 1, value: 1 } },
        { hex: '#00FF00', hsv: { hue: 120, saturation: 1, value: 1 } },
        { hex: '#00FFFF', hsv: { hue: 180, saturation: 1, value: 1 } },
        { hex: '#0000FF', hsv: { hue: 240, saturation: 1, value: 1 } },
        { hex: '#FF00FF', hsv: { hue: 300, saturation: 1, value: 1 } },
    ];

    it.each(colors)('reads $hex as HSV', ({ hex, hsv }) => {
        expect(hexToHsv(hex)).toEqual(hsv);
    });

    it.each(colors)('writes HSV as $hex', ({ hex, hsv }) => {
        expect(hsvToHex(hsv)).toBe(hex);
    });

    it('treats hue 360 as red', () => {
        expect(hsvToHex({ hue: 360, saturation: 1, value: 1 })).toBe('#FF0000');
    });

    it.each(['#2C96D3', '#D32C5A', '#7F8001', '#010203'])('keeps %s through a round trip', (hex) => {
        expect(hsvToHex(hexToHsv(hex))).toBe(hex);
    });
});
