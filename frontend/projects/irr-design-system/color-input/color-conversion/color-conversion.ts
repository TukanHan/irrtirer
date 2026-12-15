/** Color as hue in degrees (0-360), saturation and value as fractions (0-1). */
export interface HsvColor {
    hue: number;
    saturation: number;
    value: number;
}

const HexPattern = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Returns the code as `#RRGGBB`, or `null` when the text is not a hex color. */
export function normalizeHex(text: string): string | null {
    const digits = HexPattern.exec(text.trim())?.[1];
    if (!digits) {
        return null;
    }

    const isShort = digits.length === 3;
    const fullDigits = isShort ? [...digits].map((digit) => digit + digit).join('') : digits;
    return `#${fullDigits.toUpperCase()}`;
}

/** Expects a code in the `#RRGGBB` form. */
export function hexToHsv(hex: string): HsvColor {
    const red = parseInt(hex.slice(1, 3), 16) / 255;
    const green = parseInt(hex.slice(3, 5), 16) / 255;
    const blue = parseInt(hex.slice(5, 7), 16) / 255;

    const value = Math.max(red, green, blue);
    const chroma = value - Math.min(red, green, blue);
    const saturation = value === 0 ? 0 : chroma / value;

    return { hue: getHue(red, green, blue), saturation, value };
}

export function hsvToHex({ hue, saturation, value }: HsvColor): string {
    const red = getChannel(5, hue, saturation, value);
    const green = getChannel(3, hue, saturation, value);
    const blue = getChannel(1, hue, saturation, value);

    return `#${toHexPair(red)}${toHexPair(green)}${toHexPair(blue)}`;
}

function getHue(red: number, green: number, blue: number): number {
    const max = Math.max(red, green, blue);
    const chroma = max - Math.min(red, green, blue);

    if (chroma === 0) {
        return 0;
    }

    if (max === red) {
        const hue = 60 * ((green - blue) / chroma);
        return hue < 0 ? hue + 360 : hue;
    }

    if (max === green) {
        return 60 * ((blue - red) / chroma + 2);
    }

    return 60 * ((red - green) / chroma + 4);
}

/** See https://en.wikipedia.org/wiki/HSL_and_HSV#HSV_to_RGB_alternative */
function getChannel(channelOffset: number, hue: number, saturation: number, value: number): number {
    const sector = (channelOffset + hue / 60) % 6;
    const distance = Math.max(0, Math.min(sector, 4 - sector, 1));
    return value - value * saturation * distance;
}

function toHexPair(channel: number): string {
    return Math.round(channel * 255)
        .toString(16)
        .padStart(2, '0')
        .toUpperCase();
}
